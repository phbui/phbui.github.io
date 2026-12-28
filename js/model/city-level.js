// One city on a wooden table, with every work at its true place. This file knows no city by name.
import * as T from 'three';
import { clamp } from '../core/math.js';
import { atOnce, inParts } from '../core/parts.js';
import { C, Kit, Lettering, vec } from './kit.js';
import { Ground } from './ground.js';
import { MARGIN } from './level.js';
import { unpack } from './pack.js';
import { things } from './atlas.js';
import { BlockMesh } from './blocks.js';
import { Districts, LAMP } from './districts.js';
import { Disc, EdgeShelf, FLOOR, Pin, ROOM, Stand } from './homes.js';
import { JUMP, POP, RISE, Wave, pop } from './rise.js';
import { raised, stature } from './stature.js';
import { Train } from './toys/train.js';
import { Citizens } from './toys/citizens.js';

// While all of a very wide table is in view its blocks stand a little taller, or a city 48 km wide would be flat. A power of how many times it is bigger than a usual table
const STRETCH = 0.5,
  BRIDGE = 40, // metres. A bridge is about this tall, and grows by the lift of the blocks beside it
  UPRIGHT = 0.6; // the share of its opening part that an upright picture is wide

// in drawings
const LEAD = 2, // the ground is there first
  LONG = 9, // the wave crosses the picture
  FURNISH = 5, // the pins and the stands come up so long after the start
  EXTRA = 3000, // the triangles of the drone, the piece in the corner and the small effects
  SKIP = 2; // a slow machine misses drawings. The clock jumps over no more than this, or the blocks would just be there

export class CityLevel extends Ground {
  until = 0;
  fitAt = 0;
  tide = null;
  // city: a City of the atlas. files: what its pack() gave
  static async load(city, files, upright, painter) {
    const level = new CityLevel(city);
    await inParts(level.#build(files, upright, painter));
    return level;
  }
  get bare() {
    return false;
  }
  *#build({ buffer, water, tiles }, upright, painter) {
    const { city, W: w, H: h } = this;
    const { blocks, layers } = unpack(buffer);
    this.shapes = blocks;
    const s = this.scale;
    yield;
    this.blocks = yield* new BlockMesh().build(blocks, { w, h, cell: Math.min(3000, 900 * s) });
    yield;
    this.lay(layers);
    this.root.add(this.blocks.root);
    yield;
    if (tiles) this.root.add((this.districts = new Districts(this, this.blocks, tiles)).root);
    yield;
    this.flood(water);
    yield;
    const school = city.works.find(x => x.toy === 'train');
    if (school) this.train = new Train(w, this.root, school, s);
    yield;
    yield* this.#furnish(upright, painter);
  }
  // shelves and discs stand past the edge, and the first view must hold them too
  get box() {
    const b = super.box;
    for (const { pos, margin: r } of this.pieces)
      if (r) for (const s of [-r, r]) b.points.push(vec(pos.x + s, 0, pos.z), vec(pos.x, 0, pos.z + s));
    // a disc past one edge moves the middle of the picture
    if (!this.baseH) {
      const xs = b.points.map(p => p.x);
      b.cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    }
    return b;
  }
  range(rig) {
    const r = super.range(rig),
      { mid } = this;
    return { ...r, x: mid, hx: r.hx && r.hx + Math.abs(mid - r.x) };
  }
  // a very wide board opens on the part that holds its works. An upright picture comes closer, to the middle one of its pins, or the blocks would be too small to read
  get opening() {
    const { first: f, opens } = this.city;
    if (opens !== 'first') return null;
    const w = f.w * (this.upright ? UPRIGHT : 1),
      es = this.pins.map(p => p.pos.x).sort((a, b) => a - b),
      cx = this.upright ? es[es.length >> 1] : f.e,
      points = [-0.5, 0.5].flatMap(x => [-0.5, 0.5].map(z => vec(cx + w * x, 0, -f.n + f.h * z)));
    return { cx, cz: -f.n, points };
  }
  // works out when each block comes up, in a wave that runs outward from this spot: { x, z, reach }. The clock stands still until a city rises, so this can be done before the table is shown
  plan(spot) {
    const now = RISE.uClock.value + 1,
      tide = new Wave(spot, now + LEAD, LONG);
    if (this.tide && Object.keys(tide).every(k => tide[k] === this.tide[k])) return;
    this.tide = tide;
    this.blocks.rise(tide, now);
  }
  // everything lies flat, and the wave starts
  wave(spot) {
    const now = RISE.uClock.value + 1;
    this.plan(spot);
    this.shadow(false);
    this.fitAt = now + FURNISH;
    this.fit.visible = false;
    this.grows(this.tide.end);
  }
  // blocks are coming up until this drawing. The shadows are drawn after it
  grows(until) {
    this.until = Math.max(this.until, until);
  }
  get rising() {
    return this.until > 0 || !!this.districts?.moving;
  }
  // whatever comes up goes on. n counts drawings, with every part of one, so blocks move in every picture
  #grow(n) {
    const c = RISE.uClock;
    c.value += clamp(n - (this.n ?? n), 0, SKIP);
    this.n = n;
    if (this.fitAt) {
      const x = (c.value - this.fitAt) / POP;
      this.fit.visible = x > 0;
      this.fit.scale.y = Math.max(0.001, pop(x));
      if (x >= 1) this.fitAt = 0;
    }
    this.districts?.step(c.value);
    if (!this.until || c.value < this.until) return;
    this.until = 0;
    this.shadow(true);
    this.wake(null);
  }
  arrange(upright, painter) {
    return atOnce(this.#furnish(upright, painter));
  }
  *#furnish(upright, painter) {
    Object.assign(this, { upright, painter });
    const h = this.side(upright);
    if (this.fit && h === this.baseH) return false;
    this.baseH = h;
    if (this.fit) this.free(this.fit, painter);
    this.root.add((this.fit = new T.Group()));
    yield* this.#homes();
    this.mid = this.box.cx;
    yield* this.#fittings();
    return true;
  }

  // the highest thing under a board whose middle is at e, n. A bridge counts too, with its towers
  #tallest(e, n) {
    let top = 0;
    for (const [, hi, [ring]] of this.shapes) {
      if (hi <= top) continue;
      const xs = ring.map(q => q.x),
        ys = ring.map(q => q.y),
        apart = (v, m, r) => Math.max(...v) <= m - r || Math.min(...v) >= m + r;
      if (!apart(xs, e, FLOOR.w / 2 + 5) && !apart(ys, n, FLOOR.d / 2 + 5)) top = hi;
    }
    for (const { a, b, y, towers } of this.city.bridges)
      for (let i = 0; i <= 20; i++) {
        const x = a[0] + ((b[0] - a[0]) * i) / 20,
          z = a[1] + ((b[1] - a[1]) * i) / 20;
        if (Math.abs(x - e) < 150 && Math.abs(z - n) < 110) top = Math.max(top, y + (towers ? 58 : 7));
      }
    return top;
  }
  // the clearest spot for a stage near a pin
  #room({ e, n }) {
    let best = null;
    for (const d of [190, 260, 330])
      for (let i = 0; i < 12; i++) {
        const a = e + Math.cos((i / 6) * Math.PI) * d,
          b = n + Math.sin((i / 6) * Math.PI) * d;
        if (a < 150 || a > this.W - 150 || b < 110 || b > this.H - 110) continue;
        const top = this.#tallest(a, b),
          cost = top + d * 0.05 + (b > n ? 6 : 0);
        if (!best || cost < best.cost) best = { cost, e: a, n: b, y: top + 12, foot: 0 };
      }
    return best;
  }
  // which home each place gets, before anything is built
  #plan() {
    const { places } = this.city,
      pinned = places.filter(p => p.pinned),
      shared = p => ({ id: p.id, label: p.plate, place: p, works: p.works });
    const stands = pinned.flatMap(p =>
      p.works
        .filter(w => w.standAt(p))
        .map(w => ({ Home: Stand, id: w.id, label: w.label, place: p, works: [w], spot: w.standAt(p), toy: w.toy })),
    );
    // a table with no stand of its own shows its one work on a small stage
    if (!stands.length) for (const p of pinned) stands.push({ ...shared(p), Home: Stand, spot: this.#room(p), toy: 'stage' });
    const toyOf = p => p.works.find(w => w.toy)?.toy;
    return [
      ...stands,
      ...places
        .filter(p => p.precision === 'city')
        .map(p => ({ ...shared(p), Home: EdgeShelf, toy: toyOf(p) ?? (p.works.length > 1 ? 'pages' : 'crate') })),
      ...places.filter(p => p.precision === 'outside').map(p => ({ ...shared(p), Home: Disc, toy: toyOf(p) ?? 'stage' })),
    ];
  }
  *#homes() {
    const { city, W: w, H: h, baseH: heading } = this,
      plan = this.#plan();
    const letters = (this.letters = new Lettering([city.plate.toUpperCase(), ...plan.flatMap(o => o.Home.words(o))]));
    this.pins = city.places.filter(p => p.pinned).map(p => new Pin(p));
    const pin = id => this.pins.find(p => p.id === id);
    this.homes = [];
    for (const o of plan) {
      yield;
      this.homes.push(new o.Home({ ...o, pin: pin(o.place.id), w, h, heading, letters }));
    }
    for (const x of this.homes) this.fit.add(x.group);
    // a pin whose works all stand right beside it needs no plate of its own
    for (const p of this.pins) {
      const near = this.homes.filter(x => x.tied && x.tie[0] === p.pos);
      if (p.works.every(id => near.some(x => x.works.includes(id)))) p.alias = near[0].id;
    }
    this.pieces = [...this.homes, ...this.pins.filter(p => p.alias !== p.id)];
    if (this.train) this.pieces.push(this.train.piece);
    for (const g of city.groups) this.pieces.push(this.#fold(g, g.places.map(pin)));
    this.systems = [this.train, ...this.homes.map(x => x.toy)].filter(Boolean);
    const cast = this.homes.filter(x => x.toy.constructor.cast.length);
    this.citizens = cast.length ? new Citizens(cast, this.fit) : null;
    if (this.citizens) this.systems.push(this.citizens);
    this.start = (this.homes[0] ?? this.pins[0])?.id;
  }
  // pins of one school that share a plate while they are close together
  #fold({ id, plate }, pins) {
    for (const p of pins) p.school = id;
    const works = [...new Set(pins.flatMap(p => p.works))],
      pos = pins.reduce((a, p) => a.add(p.pos), vec(0, 0, 0)).multiplyScalar(1 / pins.length);
    return { id, folds: pins, pos, half: [20, 20], label: plate, count: things(works.length), works, rank: 4 };
  }
  // pins, threads, bridges, hand-made parts and the city's name on the wood
  *#fittings() {
    const k = new Kit(),
      marks = new Kit();
    for (const p of this.pins) p.build(k);
    for (const p of this.homes) if (!p.tied) p.build(k);
    const ties = this.#threads();
    this.ties = ties.empty ? null : ties.mesh();
    if (this.ties) this.fit.add(this.ties);
    yield;
    if (this.train) for (const z of [32, 48]) k.box(this.W, 2, 3 * this.scale, C.ink, this.W / 2, -2, z * this.scale);
    this.fit.add((this.tops = k.mesh()));
    this.tops.frustumCulled = false; // its pins go up and down
    yield;
    for (const b of this.city.bridges) this.#bridge(marks, b);
    for (const p of this.city.shapes) marks.part(p);
    this.marks = marks.empty ? null : marks.mesh(true, 'mark');
    if (this.marks) this.fit.add(this.marks);
    yield;
    this.tall = null;
    this.#names();
    this.extra = this.#count();
  }
  // the red threads from the pins to their stands
  #threads() {
    const k = new Kit();
    for (const p of this.homes) if (p.tied) p.build(k);
    return k;
  }
  // the triangles of all that is no block
  #count() {
    let n = 0;
    const count = o => {
      if (o === this.blocks.root || o === this.districts?.root) return;
      const { index, attributes } = o.geometry ?? {};
      if (o.isMesh) n += ((index ?? attributes.position).count / 3) * (o.count ?? 1);
      o.children.forEach(count);
    };
    count(this.root);
    return n + EXTRA;
  }
  #bridge(k, { a, b, y, towers }) {
    const dx = b[0] - a[0],
      dn = b[1] - a[1],
      l = Math.hypot(dx, dn),
      r = Math.atan2(dn, dx),
      box = (w, h, d, t, foot, side = 0) =>
        k.box(w, h, d, C.card, a[0] + dx * t + Math.sin(r) * side, foot, -(a[1] + dn * t) + Math.cos(r) * side, r);
    box(l, 7, 34, 0.5, y);
    for (let t = 0.1; t < 0.95; t += Math.max(0.1, 70 / l)) box(16, y, 40, t, 0);
    if (towers) for (const t of [0.24, 0.76]) for (const side of [-21, 21]) box(12, y + 58, 9, t, 0, side);
  }
  #names() {
    const { W, H, scale } = this,
      S = MARGIN * scale + 0.8; // just in front of the wood
    this.plate = [
      [W, W / 2, S, 0],
      [H, -S, -H / 2, -Math.PI / 2],
      [W, W / 2, -H - S, Math.PI],
      [H, W + S, -H / 2, Math.PI / 2],
    ].map(([w, x, z, ry]) => {
      const g = this.letters.plate(this.city.plate.toUpperCase(), 130 * scale, w * 0.5),
        s = -w * 0.16;
      g.position.set(x + Math.cos(ry) * s, -97 * scale, z - Math.sin(ry) * s);
      g.rotation.y = ry;
      this.fit.add(g);
      return g.position.clone();
    });
  }

  // no thread hangs in the picture of a scene
  scene(on) {
    if (this.ties) this.ties.visible = !on;
  }
  // the name of the city on the wood takes a tap, unless the view is close
  sign(rig, x, y) {
    if (rig.w <= 1500) return false;
    return this.plate.some(p => {
      const o = rig.project(p);
      return Math.abs(o.x - x) < 150 && Math.abs(o.y - y) < 14;
    });
  }

  // the pin nearest to the middle of the view
  aim({ x, z }) {
    const far = ({ pos }) => Math.hypot(pos.x - x, pos.z - z),
      p = this.pins.reduce((a, b) => (a && far(a) <= far(b) ? a : b), null);
    return p && { id: p.id, x: p.pos.x, z: p.pos.z };
  }
  near(rig, flies) {
    if (!flies) this.districts?.land();
    this.districts?.look(rig);
    this.blocks.near(this.districts?.open || rig.w < 1000 * Math.max(1, this.scale * 0.8));
    this.#rise(rig.w);
    for (const { toy, pos, group } of this.homes) toy.away = rig.misses(pos, ROOM * group.scale.y);
    // the jump belongs to the picture of this moment, or houses that come up close by would shoot over the roofs
    RISE.uJump.value = (rig.spot.reach * JUMP) / this.tall.stretch;
  }
  // heights are true close up, and grow with the picture in steps, see stature.js. The pins, the stands and the bridges go with the roofs
  #rise(w) {
    const now = this.#stature(w),
      { stretch: k, lift } = now;
    if (k === this.tall?.stretch && lift === this.tall.lift) return;
    this.tall = now;
    this.blocks.root.scale.y = k;
    if (this.districts) this.districts.root.scale.y = k;
    RISE.uLift.value = lift / k;
    this.float(this.#over(w));
    const { position } = this.tops.geometry.attributes;
    for (const p of this.pins) p.raise(raised(now, p.foot), position);
    position.needsUpdate = true;
    for (const h of this.homes) h.raise?.(raised(now, h.y));
    for (const g of this.pieces) if (g.folds) g.pos.y = g.folds.reduce((sum, p) => sum + p.pos.y, 0) / g.folds.length;
    if (this.ties) this.#threads().moved(this.ties.geometry);
    if (this.marks) this.marks.scale.y = k + lift / BRIDGE;
    this.citizens?.again();
    this.wake(null, LAMP);
  }
  // 0 close up, and 1 when all of a very wide table is in view
  #over(w) {
    return this.scale > 1 ? this.far(w) : 0;
  }
  #stature(w) {
    return stature(w, this.scale ** (this.#over(w) * STRETCH));
  }
  sinks(p, w) {
    if (!p.raise) return 0;
    const y = p.foot ?? p.y,
      now = this.tall ? raised(this.tall, y) : 0; // before the first picture everything stands at its true height
    return now - raised(this.#stature(w), y);
  }
  get lively() {
    return !!this.train || this.homes.some(({ toy }) => toy.moves && !toy.away);
  }
  get loading() {
    return this.rising || !!this.districts?.loading;
  }
  expect(rig) {
    this.districts?.expect(rig);
  }
  get pending() {
    return !!this.districts?.pending;
  }
  // frees one part of the table while the rest stays
  drop(root) {
    this.free(root, this.painter);
  }
  dispose(painter) {
    this.districts?.close();
    super.dispose(painter);
  }
  lite(on) {
    this.districts?.lite(on);
  }
  shadow(on) {
    this.blocks.shadow(on);
    this.districts?.shadow(on);
  }
  update(dt, state) {
    this.calm = state.calm;
    this.#grow(state.clock);
    for (const s of this.systems) s.update(dt, state);
  }
}
