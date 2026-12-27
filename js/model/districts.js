// The streets of a metro. A tile is about one square km and comes in three grades: houses one by one, rows, where close neighbours are one block, and strips, where a row and its yards are one block. detail.js says which tile gets which.
// This file loads them and swaps them. What stands on a tile stays until all of what follows is ready. Then the new blocks come up while the old ones go flat, on the way in and on the way out. A swap that has begun ends before the next one.
// The middle of the picture goes first, and no swap begins that would take the picture over LIMIT.
import * as T from 'three';
import { now } from '../core/math.js';
import { inParts } from '../core/parts.js';
import { TIME } from '../data/tokens.js';
import { Missing } from './atlas.js';
import { BlockMesh } from './blocks.js';
import { GRADES, LEAVE, MASSES, OUT, SIDE, WIDE, choose, open } from './detail.js';
import { unpack } from './pack.js';
import { RISE, Wave } from './rise.js';

export const LIMIT = 110000, // triangles in one picture, with everything that stands on the table
  LAMP = 200; // milliseconds that the shadows wait for the next change of the blocks
const CLOSE = 2000, // a swap stays so far under it
  SPARE = 9000, // of them are kept free for swaps, when two grades of a tile are there at once
  ROUND = 5000, // the rest of the table differs a little between an upright and a wide screen, and must not change the choice
  HOLD = 220000, // what is kept in memory, with the tiles just off the screen
  SIDES = [1, 2, 3], // how many tiles by how many make one mesh of each grade, because a picture may not hold too many meshes
  TALL = 500,
  LANES = 4, // jobs on their way at once
  FILES = 9, // and so many files are asked for in one go, because each one takes time from the picture. The biggest part has as many
  NEXT = 16, // milliseconds until the next few
  WAITS = [2000, 8000, 30000], // milliseconds until files that did not come are asked for again, and the last wait comes again and again
  SHORT = 2, // drawings that the wave of a swap needs to cross the picture
  MOVED = 0.02; // the tiles are chosen again when the camera has moved by this share of the picture

// true when a box may be in the picture: its corners are not all past the same edge of it, or behind the camera
const inside = (m, box) => {
  const past = [0, 0, 0, 0, 0];
  for (const [x, y, z] of box) {
    const a = m[0] * x + m[4] * y + m[8] * z + m[12],
      b = m[1] * x + m[5] * y + m[9] * z + m[13],
      w = m[3] * x + m[7] * y + m[11] * z + m[15];
    past[0] += a < -w;
    past[1] += a > w;
    past[2] += b < -w;
    past[3] += b > w;
    past[4] += w <= 0;
  }
  return !past.includes(box.length);
};
const corners = (x0, z0, x1, z1) => [x0, x1].flatMap(x => [0, TALL].flatMap(y => [z0, z1].map(z => [x, y, z])));

// What loads and leaves as one mesh: the houses of one tile, or the rows or strips of a few neighbours.
class Part {
  mesh = null;
  busy = false;
  tries = 0; // how many times in a row its files did not come
  again = 0; // when they may be asked for again
  constructor(grade, tiles) {
    Object.assign(this, { grade, tiles });
    this.size = tiles.reduce((n, t) => n + t.size[grade], 0);
  }
  // a part that failed is left out of every choice until its time has come
  get failed() {
    return now() < this.again;
  }
  // the blocks of its tiles in one list, still the big ones first. own: the numbers of the blocks of each tile. None of them shows until its tile asks for it
  *build(files) {
    const all = files.flatMap(({ blocks }, i) => blocks.map((block, n) => ({ block, i, rank: n / blocks.length })));
    if (files.length > 1) all.sort((a, b) => a.rank - b.rank);
    this.own = new Map(this.tiles.map((t, i) => [t, all.flatMap((b, n) => (b.i === i ? [n] : []))]));
    this.tiles.forEach((t, i) => (t.swaps = files[i].swaps));
    yield;
    const mesh = yield* new BlockMesh().build(
      all.map(b => b.block),
      { w: SIDE, h: SIDE, split: false },
    );
    mesh.hide(all.keys(), true);
    return mesh;
  }
}

export class Districts {
  root = new T.Group();
  eye = new T.Matrix4();
  want = []; // the parts to have, the one nearest to the middle first
  end = null; // the grades that the end of a flight needs, by tile
  gate = MASSES;
  room = 1; // the share of the triangles that the quality step leaves
  // level: the city level. board: the BlockMesh of its masses. index: tiles.json, the names of the grades and the triangles of every tile in each of them, with 0 for a grade it does not have
  constructor(level, board, index) {
    if (index.grades?.join() !== GRADES.join()) throw new Error(`tiles.json holds other grades: ${index.grades}`);
    Object.assign(this, { level, board });
    // the triangles of the masses on every tile
    const name = (x, z) => `${Math.floor(x / SIDE)}-${Math.floor(-z / SIDE)}`,
      mass = {};
    for (const { x, z, size } of board.spots()) mass[name(x, z)] = (mass[name(x, z)] ?? 0) + size;
    // now: the grade that stands. move: the swap that runs. held: the grade it should have
    this.tiles = Object.entries(index.tiles).map(([id, sizes]) => {
      const [i, j] = id.split('-').map(Number),
        x = (i + 0.5) * SIDE,
        z = -(j + 0.5) * SIDE;
      return { id, i, j, x, z, box: corners(x - OUT, z - OUT, x + OUT, z + OUT), seen: false, size: [...sizes, mass[id] ?? 0], parts: [], now: MASSES, held: MASSES, move: null };
    });
    this.parts = GRADES.flatMap((_, grade) => {
      const sets = new Map();
      for (const t of this.tiles)
        if (t.size[grade]) {
          const key = [t.i, t.j].map(n => Math.floor(n / SIDES[grade])).join('-');
          sets.set(key, [...(sets.get(key) ?? []), t]);
        }
      return [...sets.values()].map(tiles => new Part(grade, tiles));
    });
    for (const p of this.parts) for (const t of p.tiles) t.parts[p.grade] = p;
  }
  get loading() {
    return this.parts.some(p => p.busy);
  }
  // streets stand somewhere in the picture
  get open() {
    return this.tiles.some(t => t.seen && (t.move || t.now < MASSES));
  }
  get moving() {
    return this.tiles.some(t => t.move);
  }
  // something for the end of the flight is still on its way or coming up
  get pending() {
    return !!this.end && (this.want.some(p => !p.mesh && !p.failed) || this.tiles.some(t => t.seen && (t.move || t.now !== t.held)));
  }

  // called for every picture
  look(rig) {
    const m = this.#eyes(rig);
    // a camera that rests sees what it saw. Only the blocks may have changed
    if (this.last && m.every((v, i) => v === this.saw[i])) {
      if (this.changed) this.#fit();
      return;
    }
    this.saw = [...m];
    this.board.look(b => {
      const [w, s, e, n] = b.box;
      return inside(m, (b.corners ??= corners(w, -n, e, -s)));
    });
    const at = [rig.x / rig.w, rig.z / rig.w, Math.log(rig.w), rig.h, rig.slant, rig.oy / rig.ph, rig.pw / rig.ph];
    this.rig = rig;
    if (this.last?.every((v, i) => Math.abs(v - at[i]) < MOVED)) return this.#fit();
    this.last = at;
    const was = this.tiles.map(t => t.seen);
    for (const t of this.tiles) t.seen = inside(m, t.box);
    this.gate = open(rig.w, this.gate);
    const goals = this.end ? this.tiles.map(t => this.#passing(t, rig.w)) : this.#choose(rig, this.gate, t => t.seen);
    this.tiles.forEach((t, i) => (t.held = goals[i]));
    if (!this.end) this.#order(rig, t => t.seen && t.held);
    // what is off the screen, or has just come into it, is put in place at once
    const now = this.tiles.filter((t, i) => (!t.seen || !was[i]) && this.#jump(t, was[i]));
    if (now.length) this.level.wake(null, LAMP);
    this.#fit();
    this.#swap();
    this.#tidy();
    this.#load();
  }
  // a flight will end here. What is needed there comes first, so it stands before the camera arrives
  expect(rig) {
    const m = this.#eyes(rig),
      seen = new Set(this.tiles.filter(t => inside(m, t.box))),
      goals = this.#choose(rig, open(rig.w, this.gate), t => seen.has(t));
    this.end = new Map(this.tiles.map((t, i) => [t, seen.has(t) ? goals[i] : MASSES]));
    this.#order(rig, t => this.end.get(t));
    this.last = null;
    this.#load();
  }
  // the flight is over
  land() {
    if (!this.end) return;
    this.end = this.last = null;
  }
  // on a flight a tile goes from what it has to what the end needs, and through no grade between them
  #passing(t, w) {
    const end = this.end.get(t);
    if (end < t.now) return w <= WIDE[MASSES - 1] * LEAVE ? end : t.now;
    return t.now < MASSES && (w > WIDE[t.now] * LEAVE || !t.seen) ? end : t.now;
  }
  // a new drawing
  step(clock) {
    const over = this.tiles.filter(t => t.move && t.move.over <= clock);
    if (!over.length) return;
    for (const t of over) this.#put(t, t.move.to);
    this.level.wake(null, LAMP);
    this.#swap();
    this.#tidy();
  }
  #eyes({ cam }) {
    return this.eye.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).elements;
  }
  #choose(rig, gate, seen) {
    const has = t => t.size.map((n, g) => (t.parts[g]?.failed ? 0 : n)),
      list = this.tiles.map(t => ({ x: t.x, z: t.z, held: t.held, seen: seen(t), size: has(t) }));
    return choose(list, rig, gate, (LIMIT - SPARE - Math.ceil(this.level.extra / ROUND) * ROUND) * this.room);
  }
  // the parts to load. grade: what a tile needs, or false
  #order({ x, z }, grade) {
    const needs = [];
    for (const t of this.tiles) {
      const g = grade(t),
        p = g !== false && t.parts[g];
      if (p && !p.failed) needs.push([p, Math.hypot(t.x - x, t.z - z)]);
    }
    this.want = [...new Set(needs.sort((a, b) => a[1] - b[1]).map(([p]) => p))];
  }
  #ready(t, g) {
    return g === MASSES || !!t.parts[g]?.mesh;
  }
  // the triangles of the next picture: what the tiles in view draw, the squares of the board and the rest of the table
  get drawn() {
    const of = (t, g) => (g < MASSES ? t.size[g] : 0);
    return (
      this.level.extra +
      this.board.drawn +
      this.tiles.reduce((sum, t) => sum + (t.seen ? of(t, t.now) + (t.move ? of(t, t.move.to) : 0) : 0), 0)
    );
  }
  // over the limit the farthest tiles lose detail at once, those with too much of it first. This is the last resort, for a camera that is faster than the files
  #fit() {
    this.changed = false;
    if (this.drawn <= LIMIT) return;
    const { x, z } = this.rig,
      far = t => Math.hypot(t.x - x, t.z - z),
      over = this.tiles.filter(t => t.seen && (t.move || t.now < MASSES)).sort((a, b) => (b.now < b.held) - (a.now < a.held) || far(b) - far(a));
    if (!over.length) return;
    while (over.length && this.drawn > LIMIT) {
      const t = over.shift();
      this.#put(t, t.now < t.held && this.#ready(t, t.held) ? t.held : t.move ? Math.max(t.now, t.move.to) : MASSES);
    }
    this.level.wake(null, LAMP);
  }
  // puts a tile that nobody sees in order. True when that changed it
  #jump(t, was) {
    const to = this.#ready(t, t.held) ? t.held : t.now < t.held ? MASSES : t.now;
    if (to === t.now && !t.move && t.seen === was) return false;
    if (t.swaps) this.#put(t, to);
    return !!t.swaps;
  }
  // swaps what is ready, from the middle of the picture outward, as long as it fits
  #swap() {
    const { level, rig } = this;
    if (!rig) return;
    const todo = this.tiles.filter(t => t.seen && !t.move && t.held !== t.now && t.swaps && this.#ready(t, t.held));
    if (!todo.length) return;
    if (level.calm || !level.tide) {
      for (const t of todo) this.#put(t, t.held);
      return level.wake(null, LAMP);
    }
    const now = RISE.uClock.value + 1,
      { spot } = rig,
      wave = new Wave(spot, now, SHORT),
      far = t => Math.hypot(t.x - spot.x, t.z - spot.z);
    let left = LIMIT - CLOSE - this.drawn;
    // a tile that gets coarser makes room, so it goes before all others
    for (const t of todo.sort((a, b) => (b.held > b.now) - (a.held > a.now) || far(a) - far(b))) {
      const to = t.held,
        more = t.size[to];
      if (more > left) continue;
      left -= more;
      // the wave of the opening has not been here yet, so the new blocks join it
      if (to < MASSES && level.tide.at(t.x, t.z) > now) {
        this.#put(t, to);
        t.parts[to].mesh.rise(level.tide, now, t.parts[to].own.get(t));
        level.grows(level.tide.end);
        continue;
      }
      const [from, a] = this.#blocks(t, t.now),
        [next, b] = this.#blocks(t, to);
      t.move = { to, over: wave.end };
      this.changed = true;
      next.hide(b, false);
      next.rise(wave, now, b);
      from.sink(a, wave);
    }
    // no room for the first swap of all: the farthest tile that should get coarser does so at once
    const full = !this.moving && todo.filter(t => t.held > t.now).at(-1);
    if (full) {
      this.#put(full, full.held);
      this.#swap();
    }
    level.wake(null, Math.max(LAMP, (wave.end - now) * TIME.step));
  }
  // the mesh that holds a grade of a tile, and the numbers of its blocks there
  #blocks(t, g) {
    return g === MASSES ? [this.board, t.swaps] : [t.parts[g].mesh, t.parts[g].own.get(t)];
  }
  // one grade stands on a tile and nothing else does. Off the screen nothing of it is drawn
  #put(t, to) {
    this.changed = true;
    t.move = null;
    t.now = to;
    for (const g of [0, 1, 2]) if (this.#ready(t, g)) t.parts[g].mesh.hide(t.parts[g].own.get(t), g !== to || !t.seen);
    this.board.hide(t.swaps, to !== MASSES);
  }

  // starts what is wanted, a few files at a time. The rest comes in a task of its own
  #load() {
    let lanes = LANES - this.parts.filter(p => p.busy).length,
      files = FILES;
    if (this.more) return;
    for (const p of this.want) {
      if (lanes <= 0) return;
      if (p.mesh || p.busy || p.failed) continue;
      if ((files -= p.tiles.length) < 0) {
        this.more = setTimeout(() => {
          this.more = null;
          if (!this.closed) this.#load();
        }, NEXT);
        return;
      }
      lanes--;
      this.#fetch(p);
    }
  }
  async #fetch(p) {
    p.busy = true;
    let mesh = null;
    try {
      const files = await Promise.all(p.tiles.map(t => this.level.city.tile(t.id, GRADES[p.grade])));
      p.tries = 0;
      if (this.#due(p)) mesh = await inParts(this.#build(p, files));
    } catch (e) {
      this.#miss(p, e);
    }
    p.busy = false;
    if (this.closed) return;
    if (mesh && this.#due(p)) {
      p.mesh = mesh;
      this.root.add(mesh.root);
      mesh.shadow(!this.dark);
      this.level.wake(mesh.root, LAMP);
      this.#swap();
      this.#tidy();
    }
    this.#load();
    if (!this.loading) this.level.wake(null);
  }
  // what stood there stays. The files are asked for again after a while, also when the camera rests. A fault in the page would only come again
  #miss(p, e) {
    const wait = e instanceof Missing ? WAITS[Math.min(p.tries++, WAITS.length - 1)] : Infinity;
    p.again = now() + wait;
    this.last = null;
    if (wait === Infinity) return console.error(e);
    setTimeout(() => {
      if (this.closed) return;
      this.last = null;
      this.level.wake(null);
    }, wait);
  }
  #due(p) {
    return !this.closed && this.want.includes(p);
  }
  // nothing comes of it when the camera has left before its turn
  *#build(p, files) {
    if (!this.#due(p)) return null;
    const lists = [];
    for (const f of files) {
      lists.push(unpack(f));
      yield;
    }
    return yield* p.build(lists);
  }
  // what nobody needs is kept for a while, and the farthest goes when there is too much of it
  #tidy() {
    let sum = this.parts.reduce((n, p) => n + (p.mesh ? p.size : 0), 0);
    if (sum <= HOLD || !this.rig) return;
    const { x, z } = this.rig,
      far = p => Math.min(...p.tiles.map(t => Math.hypot(t.x - x, t.z - z))),
      used = p => this.want.includes(p) || p.tiles.some(t => t.seen && (t.now === p.grade || t.move?.to === p.grade || t.held === p.grade));
    for (const p of this.parts.filter(p => p.mesh && !used(p)).sort((a, b) => far(b) - far(a))) {
      if (sum <= HOLD) return;
      for (const t of p.tiles) if (t.now === p.grade || t.move?.to === p.grade) this.#put(t, MASSES);
      this.level.drop(p.mesh.root);
      p.mesh = p.own = null;
      sum -= p.size;
    }
  }
  lite(on) {
    this.room = on ? 0.5 : 1;
    this.last = null;
  }
  shadow(on) {
    this.dark = !on;
    for (const { mesh } of this.parts) mesh?.shadow(on);
  }
  close() {
    this.closed = true;
  }
}
