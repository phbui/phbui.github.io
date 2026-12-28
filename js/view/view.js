// The view: camera, light, plates, drone and the quality ladder. It draws whatever level it is given and knows nothing about cities or panels.
import * as T from 'three';
import { clamp, damp, ease, mix, now, wrap } from '../core/math.js';
import { Hold } from '../core/hold.js';
import { FPS, TIME } from '../data/tokens.js';
import { Badge } from './badge.js';
import { Dissolve } from './dissolve.js';
import { CameraRig } from './rig.js';
import { Drone } from './drone.js';
import { Effects } from './effects.js';
import { listen } from './input.js';
import { move } from './motion.js';
import { Painter } from './painter.js';
import { rehearsal } from './rehearsal.js';
import { Revival } from './revival.js';
import { PlateLayer } from './plates.js';
import { QualityLadder } from './ladder.js';

const sec = ms => ms / 1000,
  pause = ms => new Promise(r => setTimeout(r, ms)),
  FLIGHT = sec(TIME.flight),
  EASY = sec(TIME.sheet), // a small move of the camera
  TAP = 64, // how wide the dust under a finger is, in pixels
  SPARK = 112,
  LAG = 250, // while the camera moves the shadows are drawn again after so many milliseconds, and on the low steps of the ladder not before it rests
  AFTER = 150, // it rests so long after the last touch
  DOZE = 5000, // a phone stops drawing after so long without a touch or a move
  STEP = 0.45, // one press of a zoom button
  HASTE = 8, // a tap on the way makes the rest of a trip so many times as fast
  LINGER = [0.45, 1.2], // the camera slows down to this share of its speed when the houses at the end of its flight are not up yet, for so many seconds at most
  FLYING = ['fly', 'oy', 'sc'],
  HOLD = 1.5, // seconds. With reduced motion a picture waits so long for the houses of the next one
  CLOSER = 0.8, // the blocks get lower as the camera comes closer, see stature.js, so the shadows of a whole table are drawn again whenever the width of the picture has changed by this factor
  SHADE = 1.7, // the shadow map covers so many widths of the picture to each side
  TRIAL = 5, // milliseconds for a rehearsal in one picture
  PATIENCE = 4000, // so long a table waits for its programs
  ALL = 0.97, // from this share of its widest view on the whole table counts as in view
  NARROW = 640, // pixels. A picture less wide than this is a phone held upright, and looks from closer
  CLOSE = [310, 500], // metres across a close view, on a narrow and on a wide picture
  STAGE = [96, 150], // and across a scene
  FAR = [2600, 0.62], // metres, and a share of the widest view: over the smaller of the two a picture is wide
  LIT = 2600, // metres. The shadow map follows the picture until it covers so much to each side, on a table of the usual size
  PUSH = 0.35; // how far a finger or a wheel pushes on before the next level opens, as a logarithm

export class View extends EventTarget {
  constructor(stage, canvas, layer, opts) {
    super();
    Object.assign(this, { stage, canvas, layer });
    this.reduced = opts.reduced;
    this.paused = opts.reduced;
    this.hi = opts.insets;
    this.insets = { t: 0, b: 0 };
    this.selected = null;
    this.level = null;
    this.clock = 0; // seconds, for the drawings
    this.hold = new Hold(FPS);
    this.drawing = false; // a new drawing is due
    this.phone = matchMedia('(pointer: coarse)').matches;
    this.moved = this.stirred = this.shaded = 0; // when the camera was last pushed, when anything last moved, and when the shadows were drawn
    this.anims = new Map();
    this.haste = this.pace = 1; // how fast a trip and a flight run
    this.waited = 0; // seconds that a flight has waited
    this.dusk = false; // the shadows come up when the blocks stand
    this.dirty = true;
    this.#boot(opts.style);
  }
  say(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail }));
  }
  get baseH() {
    return this.level?.baseH || 0;
  }
  get wide() {
    return this.rig.w > this.wideW;
  }
  // nothing is drawn. lost: the graphics chip is away, see revival.js. off: the visitor asked for the plain list. closed: for good
  get dead() {
    return !!(this.lost || this.off || this.closed);
  }
  // the chip is back, and all it had is sent to it again when it is drawn
  revive() {
    this.lost = false;
    this.fence = null; // it belonged to the chip that is gone
    this.last = now();
    this.shadowDue = 0;
    this.dirty = this.plates.stale = true;
  }
  // the model is gone for good. The frames stop, and the memory of the chip goes back
  close() {
    this.closed = true;
    cancelAnimationFrame(this.raf);
    this.level?.dispose(this.painter);
    this.level = null;
    for (const { done } of this.trials.splice(0)) done(); // whoever waits for a rehearsal goes on, and finds the model gone
    this.r.dispose();
    this.r.forceContextLoss();
  }

  #boot(style) {
    const r = (this.r = new T.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' }));
    r.toneMapping = T.NoToneMapping;
    r.shadowMap.enabled = true;
    r.shadowMap.type = T.PCFShadowMap;
    r.shadowMap.autoUpdate = false;
    r.info.autoReset = false;
    r.debug.checkShaderErrors = false; // asking for the log of a shader stops the page until it has compiled
    this.scene = new T.Scene();
    this.scene.background = new T.Color();
    this.rig = new CameraRig();
    this.trials = []; // meshes that are drawn once where nobody sees it, before they are shown
    this.fill = new T.HemisphereLight();
    this.key = new T.DirectionalLight();
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(2048, 2048);
    this.scene.add(this.fill, this.key, this.key.target);
    this.painter = new Painter(this);
    this.effects = new Effects(this);
    this.drone = new Drone(this);
    this.dissolve = new Dissolve(this);
    this.badge = new Badge(this);
    this.plates = new PlateLayer(this);
    this.ladder = new QualityLadder(this, this.phone);
    new Revival(this);
    this.resize();
    this.setStyle(style);
    listen(this);
  }

  // ---- levels. The old level only leaves the scene here. Travel decides whether to dispose of it
  show(level, pose = null) {
    this.level?.root.removeFromParent();
    this.level = level;
    this.scene.add(level.root);
    level.wake = (root, wait = 0) => {
      if (this.level !== level) return;
      if (root) this.painter.skin(root);
      this.shadowDue = now() + wait;
      this.dirty = true;
    };
    level.shown(this.painter);
    level.arrange(this.portrait, this.painter);
    level.lite(!!this.wasLite);
    this.painter.skin(this.scene);
    for (const k of [...this.anims.keys()]) if (k !== 'lamp') this.anims.delete(k); // the lamp goes on over the new table, or it would stay dim
    this.effects.clear();
    this.vel = this.follow = this.box = this.speed = this.was = null;
    this.dusk = !!pose; // a level that comes with a pose is on its way up
    this.key.shadow.intensity = +!pose;
    this.selected = null;
    this.inScene = this.shadowed = false;
    this.settleHome();
    this.#rest(!!this.first, !!this.first);
    this.#stand();
    Object.assign(this.rig, { h: level.baseH, sc: 0, ty: 0, tilt: null });
    if (pose) {
      this.pose(pose);
      Object.assign(this.rig, { homeW: pose.w, homeEl: pose.el, tilt: null });
    }
    this.plates.build();
    this.hover(null);
    this.shadowDue = 0;
    this.dirty = true;
  }
  settleHome() {
    this.#homeAt(this.baseH);
    this.facing = this.baseH;
    this.rig.homeW = this.home.w;
    this.rig.homeEl = this.home.el;
    this.rig.closeEl = this.level.closeEl;
    const { opening } = this.level;
    this.first = opening && this.fit(this.baseH, opening);
    const { ph } = this.rig,
      { t, b } = this.hi;
    this.level.settled(this.rig, this.home, ph - t - b);
    this.nearW = this.#shadowMost / SHADE;
    this.wideW = Math.min(FAR[0], this.home.w * FAR[1]);
  }
  // the whole table, facing h. It is fitted again only when the table, the heading, the picture or what covers it is another one
  #homeAt(h) {
    const { rig, hi, level } = this,
      now = [level, h, rig.pw, rig.ph, hi.t, hi.b];
    if (!this.fitted?.every((v, i) => v === now[i])) Object.assign(this, { fitted: now, home: this.fit(h) });
    return this.home;
  }
  // where the view rests: 'home' is the whole table, 'first' the part it opened on, and null anywhere else
  get still() {
    if (this.selected !== null) return null;
    return !this.away ? 'home' : this.opened ? 'first' : null;
  }
  #rest(away, opened = false) {
    if (away === this.away && opened === this.opened) return;
    Object.assign(this, { away, opened });
    this.plates.stale = true;
    this.say('away', away);
  }
  // puts the camera at the opening view, or over the whole table
  #stand() {
    const { x, z, w, oy = this.offsetFor() } = this.opened ? this.first : this.home;
    Object.assign(this.rig, { x, z, w, oy });
  }
  pose({ x, z, w, oy, el, ty = 0, h = 0 }) {
    Object.assign(this.rig, { x, z, w, oy, ty, h, sc: 0, tilt: el });
    this.dirty = true;
  }
  // one level takes the place of another in the middle of a move. act() does it. The old picture stays in front, grows by this much and fades
  swap(act, grow = 0, at = { x: this.rig.pw / 2, y: this.rig.ph / 2 }) {
    if (this.dead) return act();
    const { badge, rig: g } = this,
      up = badge.shown;
    badge.show(false);
    this.dissolve.take(() => {
      g.apply();
      this.#draw();
    });
    badge.show(up);
    act();
    this.dissolve.play(grow, at);
    g.apply();
    this.level.near(g);
    this.#draw();
    this.dirty = true;
  }
  // flies straight at a pose. to() is asked on every frame, because a model may still be lifting, and so is also()
  dive(to, dur, curve = ease, also) {
    return new Promise(done => {
      const g = this.rig,
        a = { x: g.x, z: g.z, w: g.w, oy: g.oy, ty: g.ty, h: g.h, sc: g.sc, el: g.el() },
        rest = this.#coast(dur);
      ['fly', 'oy', 'sc', 'turn', 'back'].forEach(k => this.anims.delete(k));
      this.vel = null;
      this.tween(
        'dive',
        dur,
        u => {
          const b = to(),
            e = curve(u),
            w = Math.exp(mix(Math.log(a.w), Math.log(b.w), e)),
            f = Math.abs(b.w / a.w - 1) > 0.1 ? (w - b.w) / (a.w - b.w) : 1 - e;
          Object.assign(g, {
            x: b.x + (a.x - b.x) * f + rest(0, u),
            z: b.z + (a.z - b.z) * f + rest(1, u),
            w: w * Math.exp(rest(2, u)),
            oy: mix(a.oy, b.oy, e),
            ty: mix(a.ty, b.ty || 0, e),
            h: a.h * (1 - e),
            sc: mix(a.sc, 0, e),
            tilt: mix(a.el, b.el, e),
          });
          also?.(e);
        },
        done,
      );
    });
  }
  // what is left of the move the camera was in, so a new one starts at its speed. i: x, z, the width, the offset, the height or the slant. It dies away within the new move
  #coast(dur) {
    const { w } = this.rig,
      most = [w, w, 1, this.rig.ph / 2, w, 0.5].map(m => m / dur),
      v = (this.speed ?? []).map((s, i) => clamp(s, -most[i], most[i]));
    return (i, u) => (v[i] ?? 0) * dur * u * (1 - u) ** 2;
  }
  // from a pose to the opening view of the table
  settle(dur, curve) {
    return new Promise(done => {
      this.turnTo(this.baseH, true, dur, this.first, curve);
      this.tween('land', dur, () => {}, done);
    });
  }
  hurry() {
    this.haste = HASTE;
  }
  // the camera leaves for another level. From here on no finger moves it and no plate takes a tap
  depart() {
    this.travelling = true;
    this.plates.drop();
  }
  arrive() {
    this.travelling = false;
    this.rig.tilt = null;
    this.haste = 1;
    if (!this.level) return;
    if (this.reframe) this.#straighten();
    if (this.up) this.plates.raise(this.reduced);
    this.plates.stale = true;
    this.shadowDue = 0;
    if (!this.selected) this.hover(this.level.start);
    this.dirty = true;
    this.say('level', this.level.id);
  }
  // the screen got another shape on the way, and the move that has just ended still went to the view of the old one
  #straighten() {
    this.reframe = this.refit = false;
    const leaves = this.anims.delete('turn'); // the trip did not wait for the end of it, so a flight to a work comes next
    this.rig.h = this.baseH;
    this.settleHome();
    if (!leaves && this.still) this.#stand();
  }

  // ---- size, first view and light
  resize() {
    const w = this.stage.clientWidth,
      h = this.stage.clientHeight;
    if (!w || !h || (w === this.rig.pw && h === this.rig.ph && this.portrait !== undefined)) return;
    if (this.travelling) {
      this.reframe = true;
      this.hurry();
    }
    const rests = this.still === 'first' || this.whole;
    this.portrait = w / (h - this.hi.t - this.hi.b) < 0.95;
    this.rig.size(w, h);
    this.badge.measure();
    this.rig.closeW = this.#sized(CLOSE);
    this.quality(this.ladder.q);
    if (!this.level) return;
    const old = this.baseH;
    if (this.level.arrange(this.portrait, this.painter)) {
      this.painter.skin(this.level.root);
      this.plates.build();
    }
    if (old !== this.baseH) this.rig.h = this.baseH;
    this.settleHome();
    if (rests) this.#stand();
    else this.offset(true);
    this.shadowDue = 0;
    this.dirty = true;
    this.plates.stale = true;
  }
  setHomeInsets(i) {
    const o = this.hi;
    this.hi = i;
    if (this.level && !this.travelling && (o.t !== i.t || o.b !== i.b)) {
      const rests = this.still === 'first' || this.whole;
      this.settleHome();
      if (rests) this.#stand();
      this.dirty = this.plates.stale = true;
    }
  }
  get whole() {
    return !this.selected && (!this.away || this.#all);
  }
  // the camera is as far away as it may be, or nearly
  get #all() {
    return this.rig.w >= this.rig.homeW * ALL;
  }
  #sized([narrow, wide]) {
    return this.rig.pw < NARROW ? narrow : wide;
  }
  // the closest view, facing h, in which a whole table still fits the free part of the screen. A tall phone may look from a little higher.
  // A part of a table is fitted at the slant the camera has that close
  fit(h, box = this.level.box) {
    return this.rig.trial(() => (box.band ? this.#fill(box) : this.#whole(h, box)));
  }
  // a map covers the free part of the screen. band: the most it shows, as its north and south end. wide: its width. across: the most units in a pixel. x, z: the middle
  #fill({ band, wide, across, el, x, z }) {
    const { rig, hi: i } = this,
      [top, bottom] = band,
      oy = rig.ph / 2 - (i.t + (rig.ph - i.t - i.b) / 2);
    Object.assign(rig, { x: 0, z: 0, w: wide, h: 0, oy, sc: 0, ty: 0, tilt: el });
    rig.apply();
    const a = rig.ground(rig.pw / 2, i.t).z,
      b = rig.ground(rig.pw / 2, rig.ph - i.b).z,
      w = Math.min(wide, (wide * (bottom - top)) / (b - a), rig.pw * across);
    Object.assign(rig, { x, z, w });
    this.bound(0);
    return { el, w, x: rig.x, z: rig.z, oy };
  }
  #whole(h, box) {
    const { rig, hi: i } = this,
      m = this.portrait ? 4 : 26,
      fw = rig.pw - m * 2,
      fh = rig.ph - i.t - i.b - (this.portrait ? 14 : 40);
    Object.assign(rig, { x: box.cx, z: box.cz, h, oy: 0, sc: 0, ty: 0, tilt: null });
    let best = null;
    const o = {},
      { els } = box;
    for (const el of !els ? [rig.homeEl] : this.portrait ? els : els.slice(0, 3).slice(-1)) {
      rig.homeEl = el;
      let lo = 200,
        hi = 200000;
      const size = w => {
        rig.w = w;
        if (els) rig.homeW = w;
        rig.apply();
        const b = [1e9, 1e9, -1e9, -1e9];
        for (const p of box.points) {
          rig.project(p, o);
          b[0] = Math.min(b[0], o.x);
          b[1] = Math.min(b[1], o.y);
          b[2] = Math.max(b[2], o.x);
          b[3] = Math.max(b[3], o.y);
        }
        return b;
      };
      for (let n = 0; n < 27; n++) {
        const w = (lo + hi) / 2,
          b = size(w);
        if (Math.max(rig.pw / 2 - b[0], b[2] - rig.pw / 2) * 2 <= fw && b[3] - b[1] <= fh) hi = w;
        else lo = w;
      }
      const b = size(hi);
      if (!els) return { x: box.cx, z: box.cz, w: hi };
      const area = (b[2] - b[0]) * (b[3] - b[1]);
      if (!best || area > best.area * 1.02)
        best = { area, el, x: box.cx, z: box.cz, w: hi, oy: (b[1] + b[3]) / 2 - (i.t + (rig.ph - i.t - i.b) / 2) };
    }
    return best;
  }
  quality(q) {
    if (!this.rig.pw) return;
    this.#sharpness(Math.min(q.dpr, window.devicePixelRatio || 1));
    this.stillFolk = !!q.still;
    const side = q.map,
      sh = this.key.shadow;
    if (sh.mapSize.x !== side) {
      sh.mapSize.set(side, side);
      sh.map?.dispose();
      sh.map = null;
      this.shadowDue = 0;
    }
    if (this.wasLite !== !!q.lite) {
      this.wasLite = !!q.lite;
      this.level?.lite(this.wasLite);
      this.shadowDue = 0;
    }
    this.dirty = true;
    this.say('quality', this.ladder?.i);
  }
  // the graphics chip has drawn all it was given. A canvas that gets a new size before that stops the page until it has
  get idle() {
    const gl = this.r.getContext();
    // an answer says nothing about a picture that came after the question
    if (this.fence && this.asked !== this.drawn) {
      gl.deleteSync(this.fence);
      this.fence = null;
    }
    if (!this.fence) {
      this.asked = this.drawn;
      this.fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      return false;
    }
    if (gl.getSyncParameter(this.fence, gl.SYNC_STATUS) !== gl.SIGNALED) return false;
    gl.deleteSync(this.fence);
    this.fence = null;
    return true;
  }
  // the canvas gets its new size in one go, and none when nothing has changed
  #sharpness(dots) {
    const { r, canvas, rig } = this,
      size = [rig.pw, rig.ph, dots];
    if (this.sized?.every((n, i) => n === size[i])) return;
    this.sized = size;
    r.setDrawingBufferSize(...size);
    Object.assign(canvas.style, { width: `${rig.pw}px`, height: `${rig.ph}px` });
  }
  // readies the paint of a city while the visitor looks at the map, so the first city opens without a jam. One small thing of every kind is drawn, with a shadow
  async warm() {
    this.sample ??= rehearsal(this.dissolve.mesh); // it stays, or its programs would go
    await this.prepare(this.sample, true);
  }
  // paints and compiles something that is not shown yet, and draws every mesh of it once in a corner of one dot. A phone builds the last part of a program, and takes in the corners of a mesh, only when it draws. Resolves when it can be shown
  async prepare(root, shades = false) {
    if (this.dead) return;
    this.painter.skin(root);
    await this.#compile(root);
    if (!this.level) await this.#compile(this.scene); // the drone and the small effects
    if (this.dead || !this.level || document.hidden) return;
    const meshes = [];
    root.traverseVisible(o => o.isMesh && meshes.push(o));
    await new Promise(done => {
      this.trials.push({ root, meshes, did: [], shades, done, style: this.painter.style });
      this.dirty = true;
    });
  }
  // the chip builds the programs while the page goes on. Where it cannot do that, the rehearsal waits for them
  async #compile(root) {
    const { r, rig, scene } = this;
    if (r.extensions.has('KHR_parallel_shader_compile')) await Promise.race([r.compileAsync(root, rig.cam, scene), pause(PATIENCE)]);
    else r.compile(root, rig.cam, scene);
  }
  // builds the programs that a look needs for this table, while the table keeps the look of now
  async practise(style) {
    if (this.dead || !this.level) return;
    this.painter.skin(this.scene, style);
    const built = this.#compile(this.scene);
    this.painter.skin(this.scene);
    await built;
  }
  // the dress rehearsal, right before the real picture covers it. A few milliseconds in one picture
  #rehearse() {
    const { r, scene, trials, key } = this,
      until = now() + TRIAL;
    if (!trials.length) return;
    r.setScissorTest(true);
    r.setScissor(0, 0, 1, 1);
    const shown = scene.children.filter(o => o.visible && !o.isLight && o !== key.target),
      { needsUpdate } = r.shadowMap;
    let redo = false;
    for (const o of shown) o.visible = false;
    do {
      const { root, meshes, did, shades, done, style } = trials[0],
        m = meshes.pop();
      // the visitor chose another look since, and nobody would free the programs of the old one
      if (style !== this.painter.style) {
        this.painter.skin(root);
        trials[0].style = this.painter.style;
      }
      if (!root.parent) {
        scene.add(root);
        if (m) m.visible = false;
        for (const o of meshes) o.visible = false;
      }
      if (m) {
        const { frustumCulled } = m;
        Object.assign(m, { visible: true, frustumCulled: false });
        r.shadowMap.needsUpdate = shades;
        r.render(scene, this.rig.cam);
        Object.assign(m, { visible: false, frustumCulled });
        did.push(m);
        redo ||= shades;
      }
      if (meshes.length) continue;
      for (const o of did.splice(0)) o.visible = true;
      root.removeFromParent();
      trials.shift();
      done();
    } while (trials.length && now() < until);
    trials[0]?.root.removeFromParent();
    for (const o of shown) o.visible = true;
    r.shadowMap.needsUpdate = needsUpdate || redo;
    r.setScissorTest(false);
  }
  // the camera, a finger or a toy moves
  get moving() {
    return this.busy || now() - this.moved < AFTER;
  }
  // the first shadows of a level never wait
  get mayShade() {
    return !this.shadowed || !this.moving || (!this.ladder.q.still && now() - this.shaded >= LAG);
  }
  // a phone with nothing to do lets the drone and the toys rest. A scene goes on, and so does a toy the visitor switched on
  get dozing() {
    return this.phone && !this.inScene && !this.level.systems.some(s => s.on) && now() - this.stirred > DOZE;
  }
  #light() {
    const { key } = this,
      c = this.#shadowBox(),
      d = this.painter.sunWay(new T.Vector3());
    key.target.position.set(c.x, 0, c.z);
    key.position.copy(key.target.position).addScaledVector(d, c.far);
    key.target.updateMatrixWorld();
    const s = key.shadow;
    Object.assign(s.camera, { left: -c.r, right: c.r, top: c.r, bottom: -c.r, near: c.far * 0.3, far: c.far * 1.8 });
    s.camera.updateProjectionMatrix();
    // both offsets follow the size of one dot of the shadow map, so the lowest block that casts a shadow is always about one dot tall
    const dot = (2 * c.r) / s.mapSize.x;
    s.bias = -(dot * 0.9) / (c.far * 1.5);
    s.normalBias = dot * 0.4;
    this.r.shadowMap.needsUpdate = this.shadowed = true;
    this.shaded = now();
    this.box = c;
    this.dirty = true;
  }
  // the widest part of a table that the shadow map follows. From there on it covers all of it
  get #shadowMost() {
    return Math.min(LIT * this.level.scale, this.level.reach);
  }
  #shadowBox() {
    const {
      rig,
      level: { cx, cz, reach },
    } = this;
    if (rig.w > this.nearW) return { x: cx, z: cz, r: reach, far: Math.max(2400, reach * 2.5), near: false, w: rig.w };
    const r = clamp(rig.w * SHADE, 260, this.#shadowMost),
      f = rig.sc > 0.5 ? 60 : r * 0.45;
    return { x: rig.x + rig.f.x * f, z: rig.z + rig.f.z * f, r, far: Math.max(2400, r * 2.6), near: true, w: rig.w };
  }
  // resolves when the table wears it
  setStyle(id) {
    const worn = this.painter.use(id);
    if (this.lit && !this.anims.has('lamp')) this.painter.lamp(1);
    return worn;
  }
  lampOn() {
    if (this.lit) return;
    this.lit = true;
    const set = u => this.painter.lamp(u);
    this.reduced ? set(1) : this.tween('lamp', EASY, set);
    this.dirty = true;
  }
  raise(quick) {
    this.up = true;
    if (!this.travelling) this.plates.raise(quick);
  }

  // ---- movement
  // with reduced motion a move of the camera is a cut. The picture from before stays in front until the new one has all its houses, and fades. So one picture turns into the next, and nothing pops up
  cut() {
    if (this.reduced && !this.travelling && this.shown && !this.dead) this.swap(() => {});
  }
  tween(name, dur, fn, done) {
    if (this.reduced || dur <= 0) {
      this.anims.delete(name);
      fn(1);
      done?.();
      this.dirty = true;
      return;
    }
    this.anims.set(name, { t: 0, dur, fn, done });
  }
  offsetFor() {
    const i = this.insets;
    return this.rig.ph / 2 - (i.t + (this.rig.ph - i.t - i.b) / 2);
  }
  offset(jump) {
    if (!this.level) return;
    const a = this.rig.oy,
      b = this.whole ? this.home.oy : this.offsetFor();
    this.tween('oy', jump ? 0 : EASY, u => {
      this.rig.oy = mix(a, b, move(u));
    });
  }
  setInsets(i) {
    this.insets = i;
  }
  // glide: a flight to a thing. It starts and ends softly and takes longer when it comes much closer. A press of a button answers faster
  fly(to, { sc = 0, ty = 0, glide = false } = {}) {
    this.cut();
    const g = this.rig,
      oy = to.oy ?? this.offsetFor(),
      a = { x: g.x, z: g.z, w: g.w, sc: g.sc, ty: g.ty, oy: g.oy },
      d = Math.hypot(to.x - a.x, to.z - a.z),
      top = Math.max(0, Math.log(clamp(d * 0.75, 1, g.homeW) / Math.max(a.w, to.w))),
      la = Math.log(a.w),
      lb = Math.log(to.w),
      straight = !top && Math.abs(lb - la) > 0.1, // then the end of the flight moves to the middle of the picture on a straight line, and never leaves it
      curve = glide ? ease : move,
      dur = FLIGHT * (glide ? clamp(0.8 + Math.abs(la - lb) * 0.2, 1, 1.5) : 1),
      rest = this.#coast(dur);
    this.#rest(to !== this.home, to === this.first);
    if (g.w < this.nearW) this.shadowDue = 0;
    this.anims.delete('back');
    this.vel = null;
    if (!this.reduced)
      g.trial(() => {
        Object.assign(g, { x: to.x, z: to.z, w: to.w, oy, sc, ty });
        g.apply();
        this.level.expect(g);
      });
    g.apply();
    this.pace = 1;
    this.waited = 0;
    this.tween('oy', dur, u => {
      g.oy = mix(a.oy, oy, curve(u)) + rest(3, u);
    });
    this.tween('sc', dur, u => {
      const e = curve(u);
      g.sc = clamp(mix(a.sc, sc, e) + rest(5, u), 0, 1);
      g.ty = mix(a.ty, ty, e) + rest(4, u);
    });
    this.tween(
      'fly',
      dur,
      u => {
        const e = curve(u),
          w = Math.exp(mix(la, lb, e) + top * 4 * e * (1 - e)),
          f = straight ? (w - to.w) / (a.w - to.w) : 1 - e;
        g.x = to.x + (a.x - to.x) * f + rest(0, u);
        g.z = to.z + (a.z - to.z) * f + rest(1, u);
        g.w = w * Math.exp(rest(2, u));
      },
      () => {
        this.shadowDue = 0;
        this.plates.stale = true;
      },
    );
  }
  // the whole table
  goHome() {
    this.#leave(() => this.home);
  }
  // the view it opened on, which is the whole of a small table
  goFirst() {
    this.#leave(() => this.first ?? this.home);
  }
  #leave(to) {
    if (!this.level || this.travelling) return;
    this.select(null);
    this.turnTo(this.baseH);
    this.fly(to());
    this.hover(this.level.start);
  }
  placeOf(id) {
    return this.level?.piece(id);
  }
  pieceFor(work) {
    return this.level.pieceFor(work);
  }
  goTo(p) {
    this.select(p.id);
    this.follow = p.train ? p.id : null;
    const { x, z } = p.aim ?? p.pos,
      w = p.span ?? this.rig.closeW * p.close;
    this.fly({ x, z, w }, { ty: p.pin ? p.foot + 30 : p.pos.y - this.level.sinks(p, w) - 6, glide: true });
    this.hover(p.id);
  }
  // a folded plate opens: closer, until its pins stand 90 px apart
  open(p) {
    let d = 1e9;
    p.folds.forEach((a, i) =>
      p.folds.forEach((b, j) => {
        if (j > i) d = Math.min(d, Math.hypot(a.pos.x - b.pos.x, a.pos.z - b.pos.z));
      }),
    );
    this.fly(
      { x: p.pos.x, z: p.pos.z, w: Math.min(this.rig.homeW * 0.9, Math.max(p.folds.length * 160, (this.rig.pw * d) / 90)) },
      { ty: 20, glide: true },
    );
    this.hover(p.folds[0].id);
  }
  sceneView(p) {
    const v = p.scene;
    this.cut();
    this.turnTo(this.baseH);
    this.inScene = true;
    this.plates.hide(true);
    this.hover(null);
    const w = this.#sized(STAGE),
      tall = (w * (this.rig.ph - this.insets.t - this.insets.b)) / this.rig.pw;
    this.fly({ x: v.x, z: v.z, w }, { sc: 1, ty: v.y - this.level.sinks(p, w) + tall / 2, glide: true });
  }
  leaveScene() {
    this.inScene = false;
    this.plates.hide(false);
  }
  select(id) {
    if (this.selected === id) return;
    this.selected = id;
    if (id === null) this.follow = null;
    this.plates.stale = true;
  }
  // Each direction has its own widest view. refit: the whole table is in view and stays in view while it turns. part: it ends on this part of the table
  turnTo(h, refit = false, dur = sec(TIME.sheet * 2), part = null, curve = move) {
    const g = this.rig,
      to = this.#homeAt(h),
      { x, z, w, oy = this.offsetFor() } = part ?? to,
      a = { h: g.h, x: g.x, z: g.z, w: g.w, oy: g.oy, W: g.homeW, E: g.homeEl },
      d = wrap(h - a.h);
    this.facing = h;
    this.refit = refit;
    this.tween(
      'turn',
      !refit && Math.abs(d) < 0.001 && Math.abs(a.W - to.w) < 1 ? 0 : dur,
      u => {
        const e = curve(u);
        g.h = a.h + d * e;
        g.homeW = mix(a.W, to.w, e);
        g.homeEl = mix(a.E, to.el, e);
        if (this.refit) {
          g.x = mix(a.x, x, e);
          g.z = mix(a.z, z, e);
          g.w = mix(a.w, w, e);
          g.oy = mix(a.oy, oy, e);
        } else if (!this.anims.has('fly')) g.w = Math.min(g.w, g.homeW);
      },
      () => {
        this.refit = false;
        this.shadowDue = 0;
        this.plates.stale = true;
      },
    );
  }
  turn(dir = 1) {
    if (this.travelling || !this.level || !this.level.turns) return;
    const q = Math.PI / 2,
      whole = this.whole,
      h = Math.round((this.anims.has('turn') ? this.facing : this.rig.h) / q) * q + q * dir;
    this.cut();
    if (whole) ['fly', 'oy', 'back'].forEach(k => this.anims.delete(k));
    this.vel = null;
    this.turnTo(h, whole);
    this.#rest(!whole || Math.abs(wrap(h - this.baseH)) > 0.02);
  }
  // f under 1 comes closer. px, py: the point of the screen that stays where it is
  zoom(f, px, py) {
    if (this.travelling || !this.level || this.#push(f, px, py)) return;
    const g = this.rig;
    this.refit = false;
    g.apply();
    const a = g.ground(px, py);
    g.w = clamp(g.w * f, this.level.least(g), g.homeW);
    g.apply();
    const b = g.ground(px, py);
    if (a && b) {
      g.x += a.x - b.x;
      g.z += a.z - b.z;
    }
    this.bound(0);
    this.touched();
  }
  // a zoom that has nowhere left to go opens the next level: the city under the finger, or the level above when all of this one is in view
  #push(f, px, py) {
    const g = this.rig,
      out = f > 1,
      id = out ? null : this.level.steady ? this.pick(px, py, g.w <= this.level.least(g) * 1.02 ? TAP * 2 : 0) : null;
    if (out ? g.w < g.homeW * 0.999 : !id) return false;
    if (this.push?.id !== id || this.push.out !== out) this.push = { id, out, sum: 0 };
    this.push.sum += Math.abs(Math.log(f));
    if (this.push.sum > PUSH) {
      this.letGo();
      out ? this.say('out') : this.say('go', id);
    }
    return true;
  }
  // the fingers have lifted, or the wheel has stopped, so the next push starts from nothing
  letGo() {
    this.push = null;
  }
  // a finger takes the camera, and whatever moved it stops
  stop() {
    this.anims.delete('fly');
    this.anims.delete('back');
    this.vel = null;
  }
  // a finger drags the map by so many metres a millisecond. The mean of the last moves is the speed the map glides on with. t: now
  glide(x, z, t) {
    this.vel = { x: mix(this.vel?.x || 0, x, 0.5), z: mix(this.vel?.z || 0, z, 0.5), t };
  }
  // a finger that rests has no speed left
  slow() {
    if (this.vel && now() - this.vel.t > 60) this.vel = null;
  }
  // one press of a zoom button. It comes closer to the nearest thing, so a few presses lead through all three levels
  step(dir) {
    if (this.travelling || !this.level) return;
    const g = this.rig,
      { level } = this,
      least = level.least(g);
    if (dir < 0) {
      const w = g.w / STEP;
      if (this.#all) return this.say('out');
      return this.fly(w > g.homeW * 0.9 ? this.home : { x: g.x, z: g.z, w });
    }
    const to = level.aim(g);
    if (level.steady && g.w <= least * 1.1) return this.say('go', to.id);
    const w = Math.max(g.w * STEP, level.steady ? least : g.closeW),
      near = to && Math.hypot(to.x - g.x, to.z - g.z) > g.w * 0.02 ? 0.75 : 0;
    this.fly({ x: mix(g.x, to?.x ?? 0, near), z: mix(g.z, to?.z ?? 0, near), w: Math.min(w, g.w) });
  }
  nudge(dx, dy) {
    if (this.travelling || !this.level) return;
    const g = this.rig,
      s = g.w * 0.16,
      x = g.x + (g.r.x * dx + g.f.x * dy) * s,
      z = g.z + (g.r.z * dx + g.f.z * dy) * s,
      a = { x: g.x, z: g.z };
    this.anims.delete('fly');
    this.tween('back', sec(TIME.base), u => {
      g.x = mix(a.x, x, move(u));
      g.z = mix(a.z, z, move(u));
      this.bound(0);
      this.touched();
    });
  }
  touched() {
    this.dirty = true;
    this.moved = now();
    const { rig: g, home } = this,
      aw = !this.#all || Math.abs(wrap(g.h - this.baseH)) > 0.02 || Math.hypot(g.x - home.x, g.z - home.z) > g.w * 0.15;
    this.#rest(aw);
    if (this.whole) this.rig.oy = this.home.oy;
    else if (!this.#all && !this.anims.has('oy')) {
      const t = clamp(((this.rig.homeW - this.rig.w) / this.rig.homeW) * 2, 0, 1);
      this.rig.oy = mix(this.home.oy, this.offsetFor(), t);
    }
  }
  // the view stays on the table. over: how far past the edge it may pull
  bound(over) {
    const g = this.rig,
      { W, H, steady } = this.level,
      { x, z, hx, hz } = this.level.range(g, this.hi),
      f = (v, m, b, s) => {
        const d = v - m,
          e = Math.abs(d) - b;
        return e <= 0 ? v : m + Math.sign(d) * (b + Math.min(e * 0.35, over * s));
      };
    // the map is much bigger than a picture of it, so there the pull is a share of the picture
    g.x = f(g.x, x, hx, steady ? g.w : W);
    g.z = f(g.z, z, hz, steady ? g.w : H);
  }

  // ---- what is where on the screen
  rect(p, tall = 50) {
    const { rig } = this,
      o = {};
    let a = 1e9,
      b = 1e9,
      c = -1e9,
      d = -1e9;
    const v = (this.tmp ??= new T.Vector3()),
      rot = !p.train && Math.abs(Math.sin(this.baseH)) > 0.5,
      hx = rot ? p.half[1] : p.half[0],
      hz = rot ? p.half[0] : p.half[1];
    for (const x of [-hx, hx])
      for (const z of [-hz, hz])
        for (const y of p.tall ?? [-22, tall - 22]) {
          rig.project(v.set(p.pos.x + x, p.pos.y + y, p.pos.z + z), o);
          a = Math.min(a, o.x);
          b = Math.min(b, o.y);
          c = Math.max(c, o.x);
          d = Math.max(d, o.y);
        }
    return [a, b, c, d];
  }
  // what a finger means: the nearest of the plates and the things under them. The browser moves a tap to a button close by, so the page asks for itself
  hit(x, y, slack = 22) {
    const a = this.plates.near(x, y, slack),
      b = this.#near(x, y, slack);
    return a && !(b?.d < a.d) ? a.id : this.#name(b?.p ?? null, x, y);
  }
  pick(x, y, slack = 22) {
    return this.#name(this.#near(x, y, slack)?.p ?? null, x, y);
  }
  #near(x, y, slack) {
    let best = null,
      bd = slack + 0.01;
    for (const p of this.level.pieces) {
      if (this.level.hidden(p)) continue;
      const [a, b, c, d] = this.rect(p),
        e = Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d)) + Math.hypot(x - (a + c) / 2, y - (b + d) / 2) / 1e4; // where two things overlap the nearer middle wins
      if (e < bd) {
        bd = e;
        best = p;
      }
    }
    return best && { p: best, d: bd };
  }
  // the name of the table takes a tap as well
  #name(best, x, y) {
    if (best) return best.alias || best.id;
    return this.level.sign(this.rig, x, y) ? 'plate' : null;
  }

  // a tap that hits nothing raises a little dust, or a splash on water
  puff({ x, y }) {
    if (this.inScene) return;
    const at = this.rig.ground(x, y);
    if (at) this.effects.play(this.level.wet(this.rig.ray) ? 'splash' : 'dust', at, TAP);
  }
  // a pointer on the map or on a row of the list points at a piece
  point(id) {
    if (this.travelling || !this.level) return;
    this.plates.hot(id);
    if (this.level.steady) this.tween('point', sec(TIME.quick), u => this.level.point(id, u));
  }
  hover(id) {
    this.drone.hover(id);
    this.dirty = true;
  }

  // ---- the loop
  start() {
    this.last = now();
    const tick = t => {
      if (this.closed) return;
      this.raf = requestAnimationFrame(tick);
      if (document.hidden || this.dead || !this.level) return;
      const raw = (t - this.last) / 1000;
      this.last = t;
      // only pictures in a row say how fast the phone is
      if (!this.travelling) this.running ? this.ladder.frame(raw) : this.ladder.rest();
      this.#frame(Math.min(raw, 0.1));
    };
    this.raf = requestAnimationFrame(tick);
    document.addEventListener('visibilitychange', () => {
      this.last = now();
      this.dirty = true;
    });
  }
  get busy() {
    return this.anims.size > 0 || this.drone.busy || !!this.vel;
  }
  #frame(dt) {
    this.acc = (this.acc || 0) + dt;
    this.clock += dt;
    if (this.hold.tick(this.clock)) this.drawing = true;
    // the camera, a finger and the drone's path get every picture. When they rest, only a new drawing gets one
    const stirs = this.busy || this.dirty;
    if (stirs) this.stirred = now();
    // and so do blocks that come up, and a toy that moves close by. They do not keep a phone awake
    const live = !this.paused && !this.dozing,
      smooth = stirs || this.level.rising || (live && !this.wide && this.level.lively),
      drawn = this.drawing && (live || this.effects.live || this.drone.posing || this.plates.late),
      shade = this.shadowDue !== undefined && now() >= this.shadowDue && this.mayShade;
    this.running = smooth;
    if (!smooth) this.was = this.speed = null;
    if (!smooth && !drawn && !shade) return;
    if (smooth && (this.ladder.waits || (this.ladder.q.slow && this.acc < 0.031))) return;
    dt = Math.min(this.acc, 0.1);
    this.acc = 0;
    this.#run(dt);
    const { rig: g, level } = this,
      flies = this.anims.has('fly'),
      here = [g.x, g.z, Math.log(g.w), g.oy, g.ty, g.sc];
    if (this.was && dt > 0) this.speed = here.map((v, i) => (v - this.was[i]) / dt);
    this.was = here;
    level.scene(g.sc >= 0.5);
    if (this.dusk && !level.bare && !level.rising) {
      this.dusk = false;
      this.tween('shade', EASY, u => (this.key.shadow.intensity = u));
    }
    this.#slide(dt);
    level.update(dt, {
      live,
      wide: this.wide,
      still: this.stillFolk,
      held: this.follow,
      scene: this.inScene,
      drawing: this.drawing,
      calm: this.reduced,
      n: this.hold.n,
      clock: this.clock * FPS,
    });
    g.apply();
    level.near(g, flies);
    this.drone.step(dt);
    this.effects.step();
    this.#shade(flies);
    this.plates.dim((flies && !level.steady) || (this.reduced && this.anims.has('dissolve')));
    this.plates.update();
    this.#draw();
    this.drawing = false;
    this.dirty = this.trials.length > 0; // the rehearsal goes on in the next picture
    if (!this.shown) {
      this.shown = true;
      this.say('shown');
    }
  }
  // every move that is on its way goes on by one picture
  #run(dt) {
    const waits = this.anims.has('fly') && this.level.pending && this.waited < LINGER[1];
    if (waits) this.waited += dt;
    this.pace = damp(this.pace, waits ? LINGER[0] : 1, 8, dt);
    for (const [k, a] of [...this.anims]) {
      // a picture that waits for the next one, see cut()
      if (a.holds && (a.held === undefined || (this.level.loading && a.held < HOLD))) {
        a.held = (a.held ?? 0) + dt;
        continue;
      }
      a.t += dt * (this.travelling ? this.haste : FLYING.includes(k) ? this.pace : 1);
      const u = Math.min(1, a.t / a.dur);
      a.fn(u);
      if (u >= 1 && this.anims.get(k) === a) {
        this.anims.delete(k);
        a.done?.();
      }
    }
  }
  // the map glides on when the last finger has let go
  #slide(dt) {
    if (this.fingers.size) return this.slow();
    if (!this.vel || this.anims.has('fly') || now() - this.vel.t <= 20) return;
    const g = this.rig,
      k = Math.exp(-dt * 6);
    g.x += this.vel.x * dt * 1000;
    g.z += this.vel.z * dt * 1000;
    this.vel.x *= k;
    this.vel.z *= k;
    const x = g.x,
      z = g.z;
    this.bound(0);
    if (Math.hypot(this.vel.x, this.vel.z) * 1000 < g.w * 0.02 || Math.hypot(x - g.x, z - g.z) > 1) {
      this.vel = null;
      this.shadowDue ??= now() + 150;
      this.plates.stale = true;
    }
    this.touched();
  }
  // draws the shadows again when they are due, or when the picture has left what they cover
  #shade(flies) {
    const { rig: g, box, level, nearW: N } = this,
      due = this.shadowDue !== undefined && now() >= this.shadowDue && !(flies && this.shadowed && g.w < N && box && !box.near),
      left = flies
        ? box?.near && g.w > box.w * 1.35
        : !this.travelling &&
          box &&
          (box.near
            ? g.w > N ||
              Math.hypot(g.x + g.f.x * box.r * 0.45 - box.x, g.z + g.f.z * box.r * 0.45 - box.z) > box.r * 0.5 ||
              g.w > box.w * 1.5 ||
              g.w < box.w * 0.45
            : g.w < N * 0.9 || (!level.steady && (g.w < box.w * CLOSER || g.w > box.w / CLOSER)));
    if (due || left) {
      if (this.mayShade) {
        this.#light();
        if (due) this.shadowDue = undefined;
      } else this.shadowDue ??= now();
    }
  }
  #draw() {
    this.#rehearse();
    this.badge.step();
    this.painter.frame();
    this.r.info.reset();
    this.shadowDrawn = this.r.shadowMap.needsUpdate;
    const a = now();
    this.r.render(this.scene, this.rig.cam);
    this.cpu = mix(this.cpu || 0, now() - a, 0.1);
    this.drawn = (this.drawn || 0) + 1;
  }
  pause(on) {
    this.paused = on;
    this.dirty = true;
  }
  // does something with one toy, and jumps to its end state when nothing moves
  #toy(id, act) {
    const s = this.level?.system(id);
    if (!s) return;
    act(s);
    if (this.paused) {
      s.settle();
      this.dirty = true;
    }
  }
  // spark: the visitor did it. A level that does not have the toy leaves it alone
  toggle(id, on, spark = on) {
    const p = this.placeOf(id);
    if (!p?.system) return;
    this.stirred = now();
    if (this.level.system(id)?.on !== on) this.cut();
    if (spark) this.effects.play('spark', p.pos, SPARK);
    this.#toy(id, s => s.toggle(on));
  }
  beat(id, beat, who) {
    this.cut();
    this.#toy(id, s => {
      s.play(beat);
      s.speak(who);
    });
  }
}
