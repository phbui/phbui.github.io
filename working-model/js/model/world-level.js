// The world: one map that fills the screen from edge to edge. Every city is a figure on it that stands on its true point. Where points crowd, the figures step aside a little until a zoom gives them room.
// It is a Mercator map, the shape people know from maps on a phone. One degree of longitude is ten units. x grows east, z grows south, and the equator is z 0.
import * as T from 'three';
import { RAD, clamp } from '../core/math.js';
import { inParts } from '../core/parts.js';
import { atlas } from './atlas.js';
import { fan } from './fan.js';
import { Figure } from './figures.js';
import { C, Kit, MAT } from './kit.js';
import { Level } from './level.js';

const DEGREE = 10,
  HALF = 180 * DEGREE,
  // from north to south: how far a drag reaches, and the most that a first view shows
  WHOLE = [83.5, -80],
  LIVED = [78, -58],
  START = { lon: -88.5, lat: 37 }, // the middle of the first view: north america
  ACROSS = 2, // and the most map units a pixel of it shows, so its figures have room
  MOST = 0.8, // the widest view shows this share of the way round, so nothing on it is seen twice
  POLE = -84, // the south end of the land, below every view
  STRIPS = 4, // the land is cut in so many, and only those in view are drawn
  SPARE = 40, // units around the picture in which land is drawn
  OFF = 0.15, // the closest view in units for a pixel. Worcester and boston both have room there
  CLOSER = 0.45, // the share of the first view that a visit to the shelf shows
  ROOMY = 480, // pixels of free height from which a plate has room for the count under the name
  WIDE = [28, 0.04, 34], // how wide the foot of a figure is in pixels on the first view: at least, as a share of the picture's size, at most
  GROWS = [0.2, 1.3], // it grows with this power of the zoom, up to so many times
  ROOM = [1.02, 1.6], // how far apart two of them stand, across and down, in feet
  HEAVY = 0.5, // a town with 22 works steps aside less than one with a single work
  LAND = 11,
  RELIEF = 0.3; // how high the land lies, in pixels for a unit of LAND
const spot = ({ lon, lat }) => [lon * DEGREE, (-DEGREE / RAD) * Math.log(Math.tan(Math.PI / 4 + (lat * RAD) / 2))];
const south = lat => spot({ lon: 0, lat })[1];
// how far it is around the map
const ROUND = HALF * 2;
// the copy of a longitude that is nearest to another one
const nearest = (x, to) => x + Math.round((to - x) / ROUND) * ROUND;

// clips a ring at a line. axis: 0 for a longitude, 1 for a latitude
function clip(ring, axis, lim, keep) {
  const out = [];
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length],
      inside = keep(a[axis]);
    if (inside) out.push(a);
    if (inside === keep(b[axis])) return;
    const t = (lim - a[axis]) / (b[axis] - a[axis]);
    out.push([0, 1].map(k => (k === axis ? lim : a[k] + (b[k] - a[k]) * t)));
  });
  return out;
}

export class WorldLevel extends Level {
  constructor() {
    const [top, bottom] = WHOLE.map(south);
    super('world', HALF * 2, bottom - top, 0, (top + bottom) / 2);
    Object.assign(this, { sun: 1.9, start: atlas.cities[0].id, held: false });
  }
  static async load() {
    const level = new WorldLevel();
    await inParts(level.#build(await atlas.outline()));
    return level;
  }
  *#build(land) {
    yield* this.#land(land);
    this.figures = [];
    for (const t of atlas.towns) {
      yield;
      const f = new Figure(t, spot(t));
      this.figures.push(f);
      this.root.add(f.root);
    }
    this.pieces = this.figures.map(f => f.piece);
  }
  get turns() {
    return false;
  }
  // figures and the drone keep their size on the screen
  get steady() {
    return true;
  }
  get closeEl() {
    return 54;
  }
  least({ pw }) {
    return pw * OFF;
  }
  figure(id) {
    return this.figures.find(f => f.id === id);
  }
  shown(painter) {
    super.shown(painter);
    for (const f of this.figures) {
      f.up = 0;
      f.root.visible = true;
    }
  }
  point(id, u) {
    for (const f of this.figures) f.ease(+(f.id === id), u);
  }

  // draws the land once and lays it out three times, side by side, so the map goes on to the east and the west
  *#land(rings) {
    const kits = Array.from({ length: STRIPS }, () => new Kit()),
      wide = ROUND / STRIPS;
    for (const ring of rings) {
      yield;
      const flat = clip(ring, 1, POLE, v => v > POLE).map(([lon, lat]) => spot({ lon, lat }));
      kits.forEach((k, i) => {
        const from = i * wide - HALF,
          to = from + wide,
          r = clip(
            clip(flat, 0, from, v => v > from),
            0,
            to,
            v => v < to,
          ).map(p => new T.Vector2(...p));
        if (r.length < 3) return;
        if (T.ShapeUtils.area(r) > 0) r.reverse();
        // where two strips meet there is no coast
        k.sheet([r], 0, LAND, C.ground, false, (a, b) => a.x !== b.x || (a.x !== from && a.x !== to));
      });
    }
    yield;
    this.ground = new T.Group();
    this.copies = [];
    for (const k of kits) {
      const m = k.mesh(true, 'base');
      m.castShadow = false;
      m.geometry.computeBoundingBox();
      const { min, max } = m.geometry.boundingBox;
      for (const turn of [-1, 0, 1]) {
        const copy = m.clone();
        copy.position.x = turn * ROUND;
        this.ground.add(copy);
        this.copies.push({ copy, min, max });
      }
    }
    const sea = new T.Mesh(new T.PlaneGeometry(26000, 26000).rotateX(-Math.PI / 2), MAT.water);
    sea.receiveShadow = true;
    sea.userData.kind = 'water';
    this.ground.add(sea);
    this.root.add(this.ground);
  }

  // ---- the first view, and how the map moves under it
  get box() {
    const [x, z] = spot(START);
    return { band: LIVED.map(south), wide: this.W * MOST, across: ACROSS, el: 63, x, z };
  }
  // the map goes round to the east and the west, and stops in the north and the south, like the world it shows
  range(rig, { t, b }) {
    rig.apply();
    const [top, bottom] = WHOLE.map(south),
      edge = y => rig.ground(rig.pw / 2, y).z - rig.z,
      from = top - edge(t),
      to = bottom - edge(rig.ph - b);
    return { x: 0, z: (from + to) / 2, hx: Infinity, hz: Math.max(0, (to - from) / 2) };
  }
  settled(rig, home, free) {
    this.brief = free < ROOMY;
    this.first = home;
    this.px = clamp(Math.sqrt(rig.pw * rig.ph) * WIDE[1], WIDE[0], WIDE[2]);
    for (const p of this.pieces) p.span = home.w * CLOSER;
    this.w = 0;
    this.#follow(home);
    this.lay(rig, home.w);
  }
  // held: a flight into a city or out of one. The map stands still, and the camera does the rest
  near(rig) {
    if (this.held || !this.first) return this.#sift(rig);
    if (this.#follow(rig)) this.w = 0;
    this.#sift(rig);
    this.lay(rig, rig.w);
  }
  // the land, every city and the first view are there once, and stand where they are nearest to the camera. That happens out of sight. Gives true when a city has changed its place
  #follow({ x }) {
    const { ground, first } = this;
    ground.position.x = nearest(0, x);
    first.x = nearest(first.x, x);
    let moved = false;
    for (const { at } of this.figures) {
      const to = nearest(at[0], x);
      if (to === at[0]) continue;
      at[0] = to;
      moved = true;
    }
    return moved;
  }
  // only the land in the picture is drawn
  #sift(rig) {
    const f = rig.floor,
      { x } = this.ground.position,
      within = (a, b, [lo, hi]) => a < hi + SPARE && b > lo - SPARE;
    for (const { copy, min, max } of this.copies) {
      const dx = x + copy.position.x;
      copy.visible = !f || (within(min.x + dx, max.x + dx, f.x) && within(min.z, max.z, f.z));
    }
  }
  // the shadows go with the camera
  heart({ x, z }) {
    return { x, z };
  }
  // puts every figure down for a picture w units wide
  lay({ pw }, w) {
    if (w === this.w || !this.first) return;
    this.w = w;
    const u = w / pw,
      el = this.first.el * RAD,
      lean = Math.sin(el),
      wide = this.px * Math.min(GROWS[1], (this.first.w / w) ** GROWS[0]),
      points = this.figures.map(({ at: [x, z], town }) => ({ x: x / u, y: (z * lean) / u, weight: town.works.length ** HEAVY })),
      spots = fan(
        points,
        ROOM.map(r => r * wide),
      );
    this.ground.scale.y = RELIEF * u;
    this.figures.forEach((f, i) => f.place(spots[i][0] * u, LAND * RELIEF * u, (spots[i][1] * u) / lean, wide * u, el));
    this.wake(null);
  }
  // the city a zoom with no place of its own goes to: the one whose true point is nearest to the middle of the picture, where a city that holds more counts as nearer
  aim({ x, z }) {
    const far = ({ at, town }) => Math.hypot(at[0] - x, at[1] - z) / Math.sqrt(town.works.length),
      f = this.figures.filter(f => f.town.mapped).reduce((a, c) => (far(c) < far(a) ? c : a));
    return { id: f.id, x: f.at[0], z: f.at[1] };
  }
}
