// Name plates are HTML buttons over the canvas: paper, ink and one red dot. A plate never covers another plate, a stand or a dot, and no pole crosses a plate.
import * as T from 'three';
import { RAD, now } from '../core/math.js';
import { NAMES, SIZE, TIME } from '../data/tokens.js';
import { edge } from './edge.js';
import { names } from './names.js';
const hit = (a, b) => a[0] < b[2] + 3 && b[0] < a[2] + 3 && a[1] < b[3] + 3 && b[1] < a[3] + 3,
  TALL = SIZE.plate,
  AIR = SIZE.space[1], // between an arrow and the edge of the picture, and around the word "more"
  DRONE = 18, // the room of the drone over a figure
  KEEP = 500, // where the buttons are is read from the page so seldom, in milliseconds, while the camera moves
  DOT = SIZE.dot / 2 + 2; // a dot with its paper ring, from the middle

export class PlateLayer {
  constructor(view) {
    this.view = view;
    this.stale = true;
    this.list = [];
    this.groups = [];
  }
  // new pieces, new plates. One tap area per piece
  build() {
    const { layer: L, level } = this.view;
    L.textContent = '';
    L.classList.toggle('below', level.steady);
    this.list = level.pieces
      .filter(p => !p.alias)
      .map(p => {
        const el = document.createElement('button'),
          name = p.count ? `${p.label}, ${p.count}` : p.label,
          [many, ...what] = (p.count ?? '').split(' ');
        el.type = 'button';
        el.className = 'flag';
        el.tabIndex = -1;
        el.dataset.id = p.id;
        el.innerHTML = `<i class="pole"></i><span class="tag"><b>${level.steady ? `${p.label}<small>${many}<span> ${what.join(' ')}</span></small>` : name}</b></span><i class="ring"></i><i class="hint">more</i>`;
        el.setAttribute('aria-label', name);
        el.hidden = true;
        // the names come up one after another, and later each one comes back at once
        el.addEventListener('animationend', () => el.style.setProperty('--d', 0));
        L.append(el);
        return { p, el, tag: el.children[1], pole: el.children[0], o: {} };
      });
    this.groups = this.list.filter(f => f.p.folds);
    this.stale = true;
    this.seen(this.seenIds || new Set());
    if (this.up) this.raise(true);
  }
  raise(now) {
    this.up = true;
    const near = [...this.list].sort((a, b) => b.p.pos.z - a.p.pos.z);
    near.forEach((f, i) => {
      f.el.style.setProperty('--d', now ? 0 : i);
      f.el.classList.add('up');
    });
    this.stale = true;
    this.view.dirty = true;
  }
  drop() {
    this.up = false;
    this.list.forEach(f => {
      f.el.classList.remove('up');
      f.el.hidden = true;
    });
  }
  hide(on) {
    this.#veil('off', on);
    this.stale = this.view.dirty = true;
  }
  // the names fade out while the camera flies, and find their new places before they come back
  dim(on) {
    if (this.dimmed === on) return;
    this.dimmed = on;
    this.#veil('dim', on);
  }
  // off: a scene is on. dim: the camera flies
  #veil(why, on) {
    this.view.layer.classList.toggle(why, on);
    this.veiled = this.view.layer.matches('.off, .dim') ? (this.veiled ?? now()) : null;
  }
  // nobody sees the names, so nothing lays them out or moves them
  get faded() {
    return this.veiled != null && now() - this.veiled > TIME.base;
  }
  // the plate or the dot nearest to a point of the picture, and how many pixels away it is
  near(x, y, most) {
    if (!this.up || this.dimmed) return null;
    const s = this.view.stage.getBoundingClientRect();
    let best = null;
    for (const { el, tag, p } of this.list) {
      if (el.hidden) continue;
      const dot = el.classList.contains('dot'),
        q = (dot ? el : tag).getBoundingClientRect(),
        [l, t, r, b] = [q.left - s.left, q.top - s.top, q.right - s.left, q.bottom - s.top],
        d = Math.max(0, Math.hypot(Math.max(l - x, 0, x - r), Math.max(t - y, 0, y - b)) - (dot ? DOT : 0));
      if (d <= (best?.d ?? most)) best = { id: p.id, d };
    }
    return best;
  }
  // ids look like worcester/an-empty-lot
  seen(s) {
    this.seenIds = s;
    const c = this.view.level;
    this.list.forEach(f =>
      f.el.classList.toggle('seen', c.steady ? s.has(f.p.id) : (f.p.works || []).every(w => s.has(`${c.id}/${w}`))),
    );
    this.stale = true;
  }
  press(id) {
    this.list.forEach(f => f.el.classList.toggle('press', f.p.id === id));
  }
  // where a plate is on the page
  box(id) {
    return this.list.find(f => f.p.id === id).tag.getBoundingClientRect();
  }
  hot(id) {
    this.list.forEach(f => f.el.classList.toggle('hot', f.p.id === id));
  }
  wave(id) {
    this.list.forEach(f => f.el.classList.toggle('wave', f.p.id === id));
  }
  // the zoom has changed since the names were laid out. On the world a slide counts too, because it takes figures off the screen
  get late() {
    const { x, z, w } = this.view.rig,
      [a, b, c] = this.laid ?? [];
    return this.up && !this.faded && (w !== c || (this.view.level.steady && (x !== a || z !== b)));
  }
  // a name goes with the camera in every picture, but it only changes sides, or turns into a dot, with a new drawing
  update() {
    if (this.faded) return;
    const { rig, level, busy, drawing, hold } = this.view;
    if (!this.dimmed && (this.stale || (level.steady ? this.late : drawing && (busy ? hold.n % 2 : this.late)))) {
      if (this.stale || now() - this.read > KEEP) this.#walls();
      this.place();
      this.laid = [rig.x, rig.z, rig.w];
      this.stale = false;
    }
    for (const f of this.list)
      if (!f.el.hidden) {
        const o = f.edge ? { x: f.box[0], y: f.box[1] } : rig.project(this.anchor(f.p), f.o);
        f.el.style.transform = `translate(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px)`;
      }
  }
  #walls() {
    this.read = now();
    this.buttons = this.view.buttons?.() ?? [];
  }
  anchor(p) {
    this.a ??= new T.Vector3();
    return this.view.level.steady
      ? this.a.copy(p.foot)
      : this.a.set(p.pos.x, p.pos.y + (p.pin || p.folds ? 14 : p.train ? 0 : this.view.wide ? 24 : 44), p.pos.z);
  }
  // the size of a plate, measured once for each form it takes. A hidden plate has no size
  size(f) {
    const { pw, ph } = this.view.rig,
      key = `${!!f.edge} ${pw} ${ph}`;
    f.sizes ??= {};
    return (f.sizes[key] ??= [f.tag.offsetWidth, f.tag.offsetHeight]);
  }
  // on the world every plate stands beside its figure. A place that is off the screen gets an arrow at the edge
  under() {
    const { rig, insets: i, hi, drone } = this.view,
      sheet = i.b > hi.b, // a sheet over the map leaves no room for arrows
      free = [AIR, i.t + AIR, rig.pw - AIR, rig.ph - i.b - AIR],
      { buttons } = this,
      fresh = !this.view.busy && this.solved !== rig.w, // after a zoom each plate may go back to its best side
      row = [],
      far = [];
    this.view.layer.classList.toggle('brief', this.view.level.brief);
    // all of them change first and are measured after that, or the browser would lay out the page once for each
    for (const f of this.list) {
      const o = (f.at = rig.project(this.anchor(f.p)));
      f.edge = o.behind || o.x < 0 || o.x > rig.pw || o.y < i.t + AIR || o.y > rig.ph - i.b - TALL;
      f.box = null;
      f.el.hidden = f.edge && sheet;
      if (!f.el.hidden) f.el.classList.toggle('edge', f.edge);
    }
    for (const f of this.list) {
      if (f.el.hidden) continue;
      const o = f.at,
        [w, h] = this.size(f);
      if (f.edge) {
        far.push({ f, w, h, dx: f.p.pos.x - rig.x, dy: (f.p.pos.z - rig.z) * Math.sin(rig.el() * RAD) });
        f.side = undefined;
        continue;
      }
      const box = this.view.rect(f.p);
      if (drone.at === f.p.id) box[1] -= DRONE;
      row.push({ f, o, w, h, box, side: f.side, fresh });
    }
    if (fresh) this.solved = rig.w;
    names(row, free, buttons).forEach(({ side, box }, n) => {
      const { f, o } = row[n];
      f.side = side;
      f.box = box;
      f.el.classList.remove('dot');
      f.pole.style.height = '0';
      f.tag.style.transform = `translate(${box[0] - o.x}px,${box[1] - o.y}px)`;
      f.el.style.zIndex = 1;
    });
    this.arrows(far, free, buttons, row);
  }
  arrows(far, free, buttons, row) {
    const taken = row.flatMap(({ f, box }) => [f.box, box]);
    edge(far, free, buttons, taken).forEach((box, n) => {
      const { f, dx, dy } = far[n];
      f.box = box;
      f.el.hidden = !box;
      if (!box) return;
      f.el.classList.remove('dot');
      f.el.classList.toggle('west', dx < 0);
      f.el.style.setProperty('--way', `${Math.atan2(dy, dx).toFixed(2)}rad`);
      f.el.style.zIndex = 2;
      f.pole.style.height = '0';
      f.tag.style.transform = 'none';
    });
  }
  // pins of one school fold into one plate while they are closer than 60 px
  fold() {
    for (const g of this.groups) {
      const s = g.p.folds.map(p => this.view.rig.project(p.pos, {}));
      let near = 1e9;
      for (let i = 0; i < s.length; i++)
        for (let j = i + 1; j < s.length; j++) near = Math.min(near, Math.hypot(s[i].x - s[j].x, s[i].y - s[j].y));
      g.p.folded = near < 60;
    }
  }
  place() {
    const v = this.view,
      { rig } = v;
    if (!this.up) return;
    if (v.level.steady) return this.under();
    this.fold();
    const i = v.insets,
      W = rig.pw,
      off = p => v.level.hidden(p);
    const obs = this.list
        .filter(f => !f.p.train && !off(f.p))
        .map(f => {
          const r = v.rect(f.p, 22);
          return [f.p.id, [r[0] + 2, r[1] + 2, r[2] - 2, r[3] - 2]];
        }),
      { buttons } = this;
    for (const r of buttons) obs.push(['button', r]);
    const want = [];
    for (const f of this.list) {
      const { p, el } = f,
        o = rig.project(this.anchor(p), f.o); // the word "more" and the order of the plates read it too
      el.hidden = off(p) || o.behind || v.selected === p.id || o.x < 0 || o.x > W || o.y < i.t + 6 || o.y > rig.ph - i.b - 4;
      f.spot = null;
    }
    // measured when all are there, or the browser would lay out the page once for each
    for (const f of this.list) {
      const { p, el, o } = f;
      if (el.hidden) continue;
      f.w = f.w && f.ws === el.classList.contains('seen') ? f.w : f.tag.offsetWidth;
      f.ws = el.classList.contains('seen');
      f.opts = [];
      for (const up of [32, 50, 68, 88, 108, 130])
        for (const side of [0, 1, 0.5]) {
          const r = [o.x - side * f.w, o.y - up, o.x - side * f.w + f.w, o.y - up + TALL];
          if (r[0] < 3 || r[2] > W - 3 || r[1] < i.t + 3 || obs.some(([n, q]) => (p.open || n !== p.id) && hit(q, r))) continue;
          f.opts.push([side, up, r, [o.x, r[3], o.x, o.y - 4]]);
        }
      f.y = o.y;
      want.push(f);
    }
    const named = this.#choose(want);
    for (const f of this.list) {
      const s = named.get(f),
        { el, tag, pole } = f;
      if (el.hidden) continue;
      el.classList.toggle('dot', !s);
      el.style.zIndex = Math.round(f.o.y || 0);
      f.last = s;
      f.box = s?.[2];
      if (s) {
        tag.style.transform = `translate(${-s[0] * f.w}px,${-s[1]}px)`;
        pole.style.height = s[1] + 'px';
      }
    }
    this.#more(named, obs);
  }
  // which names stand, and where: tries a few orders and keeps the one that shows the most names on the shortest poles
  #choose(want) {
    let best = null;
    const v = this.view,
      rank = f => f.p.rank || 1,
      most = v.rig.pw >= SIZE.sheet ? NAMES.wide : v.selected !== null ? NAMES.card : NAMES.phone,
      orders = [
        [...want],
        [...want].reverse(),
        [...want].sort((a, b) => a.y - b.y),
        [...want].sort((a, b) => b.y - a.y),
        [...want].sort((a, b) => a.opts.length - b.opts.length),
        [...want].sort((a, b) => rank(b) - rank(a)),
        [...want].sort((a, b) => rank(b) - rank(a) || b.y - a.y),
      ];
    for (const o of orders)
      for (const flip of [0, 1]) {
        const placed = [],
          got = new Map();
        let score = 0;
        for (const f of o) {
          if (got.size >= most) break;
          const opts = flip ? [...f.opts].sort((a, b) => a[1] - b[1] || b[0] - a[0]) : f.opts,
            s = opts.find(q => !placed.some(r => hit(r[2], q[2]) || hit(r[2], q[3]) || hit(r[3], q[2])));
          if (s) {
            placed.push(s);
            got.set(f, s);
            score += rank(f) * 100 - (s[1] - 28) / 4 + (f.last && f.last[0] === s[0] && f.last[1] === s[1] ? 6 : 0);
          }
        }
        if (!best || score > best.score) best = { score, got };
      }
    return best.got;
  }
  // the nearest dot with room beside it says "more", so a stranger knows what the plain dots are
  #more(named, obs) {
    const W = this.view.rig.pw,
      tags = [...named.values()].map(s => s[2]),
      rings = this.list.filter(f => !f.el.hidden && !named.has(f));
    let said = false;
    for (const f of rings.sort((a, b) => b.o.y - a.o.y)) {
      const { x, y } = f.o,
        r = [x + DOT + 4, y - 10, x + 48, y + 10],
        wide = [r[0], r[1] - AIR, r[2] + AIR, r[3] + AIR], // squeezed between two names it cannot be read
        room =
          !said &&
          r[2] < W - 3 &&
          !tags.some(t => hit(t, wide)) &&
          !obs.some(([n, q]) => n !== f.p.id && hit(q, r)) &&
          !rings.some(o => o !== f && hit([o.o.x - 10, o.o.y - 10, o.o.x + 10, o.o.y + 10], r));
      f.el.classList.toggle('more', room);
      said ||= room;
    }
  }
}
