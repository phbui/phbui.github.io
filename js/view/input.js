// Touch, mouse and wheel on the table. It turns them into moves of the view and says what was tapped.
import { clamp, mix, now } from '../core/math.js';
import { TIME } from '../data/tokens.js';
import { move } from './motion.js';

const REST = 700; // after this many milliseconds a turn of the wheel is a new one

export function listen(view) {
  const s = view.stage,
    P = new Map(),
    g = view.rig;
  let down = null,
    pinch = null,
    turned = 0;
  view.fingers = P;
  // how far apart the two fingers of a pinch are
  const apart = () => {
    const [a, b] = [...P.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };
  const at = e => {
    const r = s.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  s.addEventListener('pointerdown', e => {
    if (e.button || e.target.closest('[data-own]')) return;
    if (view.travelling) view.hurry(); // while the first level is on its way there is no trip to hurry
    if (view.travelling || !view.level) return;
    P.set(e.pointerId, at(e));
    s.setPointerCapture?.(e.pointerId); // or a press that ends over a panel is never heard of again
    view.stirred = now();
    view.say('input');
    if (view.inScene) {
      down = { p: at(e), tap: true };
      return;
    }
    view.stop();
    g.apply();
    if (P.size === 1) {
      const p = at(e),
        hit = view.hit(p.x, p.y);
      down = { p, tap: true, hit, grab: g.ground(p.x, p.y) };
      view.plates.press(hit);
    }
    if (P.size === 2) {
      pinch = { d: apart() };
      if (down) down.tap = false;
      view.plates.press(null);
    }
  });
  // the mouse rests on a thing, with no button down
  const hover = (e, p) => {
    const el = e.target.closest?.('[data-id]'),
      id = el ? el.dataset.id : view.pick(p.x, p.y, 10);
    if (id === view.hot) return;
    view.hot = id;
    s.style.cursor = id ? 'pointer' : 'grab';
    view.point(id);
    view.say('hot', id);
  };
  // two fingers zoom, and pull the table along with their middle
  const squeeze = () => {
    const [a, b] = [...P.values()],
      d = apart(),
      m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    if (pinch.m) {
      view.zoom(pinch.d / d, m.x, m.y);
      g.apply();
      const G = g.ground(pinch.m.x, pinch.m.y),
        N = g.ground(m.x, m.y);
      if (G && N) {
        g.x += G.x - N.x;
        g.z += G.z - N.z;
        view.bound(0.12);
      }
    }
    pinch.d = d;
    pinch.m = m;
    view.touched();
  };
  // one finger holds the point of the ground it was put on
  const drag = p => {
    if (down.tap && Math.hypot(p.x - down.p.x, p.y - down.p.y) > 10) {
      down.tap = false;
      view.plates.press(null);
      s.style.cursor = 'grabbing';
      g.apply();
      down.grab = g.ground(p.x, p.y);
    }
    if (down.tap || !down.grab) return;
    g.apply();
    const n = g.ground(p.x, p.y);
    if (!n) return;
    const dx = down.grab.x - n.x,
      dz = down.grab.z - n.z,
      t = now(),
      k = Math.max(8, t - (down.mt || t - 16)),
      { x, z } = g;
    view.glide(dx / k, dz / k, t);
    down.mt = t;
    g.x += dx;
    g.z += dz;
    view.bound(0.12);
    view.follow = null;
    view.touched();
    if (Math.abs(g.x - x - dx) > 1 || Math.abs(g.z - z - dz) > 1) {
      g.apply();
      down.grab = g.ground(p.x, p.y);
    }
  };
  s.addEventListener('pointermove', e => {
    const p = at(e);
    if (!view.level || view.travelling) return;
    if (!P.has(e.pointerId)) {
      if (e.pointerType === 'mouse' && !view.inScene) hover(e, p);
      return;
    }
    P.set(e.pointerId, p);
    if (view.inScene || !down || P.size > 2) return; // a third finger holds the picture still
    P.size === 2 && pinch ? squeeze() : drag(p);
  });
  const up = e => {
    if (!P.delete(e.pointerId)) return;
    const p = at(e);
    if (view.inScene) {
      if (down && e.type === 'pointerup') view.say('advance');
      down = null;
      return;
    }
    if (P.size === 2) pinch = { d: apart() }; // the two that are left may not be the two it began with
    if (P.size === 1) {
      const [q] = P.values();
      pinch = null;
      g.apply();
      down = { p: q, tap: false, grab: g.ground(q.x, q.y) };
      return;
    }
    if (P.size) return;
    view.letGo();
    pinch = null;
    s.style.cursor = 'grab';
    const d = down;
    down = null;
    view.plates.press(null);
    if (!d) return;
    if (d.tap && e.type === 'pointerup') {
      if (d.hit) view.say('go', d.hit);
      else view.puff(p);
      return;
    }
    view.slow();
    const x = g.x,
      z = g.z;
    view.bound(0);
    const bx = g.x,
      bz = g.z;
    if (Math.hypot(bx - x, bz - z) > 2) {
      g.x = x;
      g.z = z;
      view.vel = null;
      view.tween('back', TIME.base / 1000, u => {
        g.x = mix(x, bx, move(u));
        g.z = mix(z, bz, move(u));
      });
    }
    view.shadowDue ??= now() + 200;
    view.plates.stale = true;
    if (view.reduced) view.vel = null;
  };
  s.addEventListener('pointerup', up);
  s.addEventListener('pointercancel', up);
  s.addEventListener('contextmenu', e => e.preventDefault());
  s.addEventListener('click', e => {
    const b = e.target.closest('[data-id]');
    if (b && e.detail === 0) view.say('go', b.dataset.id);
  });
  s.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      if (view.inScene || view.travelling || !view.level) return;
      view.say('input');
      const p = at(e);
      if (now() - turned > REST) view.letGo();
      turned = now();
      view.anims.delete('fly');
      view.follow = null;
      view.zoom(Math.exp(clamp(e.deltaY * (e.deltaMode ? 16 : 1), -160, 160) * (e.ctrlKey ? 0.009 : 0.0016)), p.x, p.y);
    },
    { passive: false },
  );
}
