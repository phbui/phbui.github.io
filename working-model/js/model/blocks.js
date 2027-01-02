// Turns a pack into meshes.
import * as T from 'three';
import { dice } from '../core/math.js';
import { C, Kit, MAT } from './kit.js';
import { MARGIN, bulk } from './level.js';
import { POP, STRAY } from './rise.js';

const FAR = 4e3 * 8, // eighths of a metre. No edge counts as longer, and a side inside a roof counts as so far away
  TALLER = 220; // metres that a block may be drawn above its true roof. What is culled by its true shape gets this much room

// one stretch of a buffer goes to the graphics chip again. One piece, because many small ones make its driver complain
const renew = (attribute, from, to) => {
  const old = attribute.updateRanges[0],
    a = Math.min(from, old?.start ?? from);
  attribute.clearUpdateRanges();
  attribute.addUpdateRange(a, Math.max(to, old ? old.start + old.count : 0) - a);
  attribute.needsUpdate = true;
};

// a mesh of raw corners for the kinds that need no colour of their own
const flat = (p, kind, mat) => {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  const n = new Float32Array(p.length);
  for (let i = 1; i < n.length; i += 3) n[i] = 1;
  g.setAttribute('normal', new T.BufferAttribute(n, 3));
  const m = new T.Mesh(g, mat);
  m.receiveShadow = true;
  m.userData.kind = kind;
  return m;
};

// a mesh of blocks. The shadow pass moves its corners in the same way
const standing = g => {
  const m = new T.Mesh(g, MAT.city);
  m.customDepthMaterial = MAT.cast;
  m.castShadow = m.receiveShadow = true;
  m.userData.kind = 'city';
  g.boundingSphere.radius += TALLER;
  return m;
};

// the desk every level stands on
export function deskMesh(x, y, z, k = 1) {
  const m = new T.Mesh(new T.PlaneGeometry(26000 * k, 26000 * k).rotateX(-Math.PI / 2), MAT.desk);
  m.position.set(x, y, z);
  m.receiveShadow = true;
  m.userData.kind = 'desk';
  return m;
}

// the water of a table: { y, rings, cut }. The pipeline has cut it into triangles, which takes too long for a phone. Every number is the step from the one before, because that makes a small file. rings: east and north in turn. cut: the numbers of the corners of all triangles, counted over all rings
export function waterMesh(shapes) {
  const p = [],
    index = [];
  for (const { y, rings, cut } of shapes) {
    let at = p.length / 3;
    for (const r of rings) for (let i = 0, e = 0, n = 0; i < r.length; i += 2) p.push((e += r[i]), y + 1, -(n += r[i + 1]));
    for (const step of cut) index.push((at += step));
  }
  if (!index.length) return null;
  const m = flat(p, 'water', MAT.water);
  m.geometry.setIndex(index);
  return m;
}
const PLATE = 4000; // metres. The widest triangle of a table
// the wooden base, its ground sheet and the card layers of a hilly place. x runs east from 0 to w, z runs from 0 to -h
export function baseMesh(w, h, layers) {
  const b = new Kit(),
    s = bulk(w),
    m = MARGIN * 2 * s;
  // the wood lies further below the ground on a wide table, or the two would flicker from far away. A very wide one is cut in squares: a triangle that runs from behind the camera to far away gets a wrong depth now and then, and hides the city for one picture
  const slab = (w2, tall, h2, color, y) => b.box(w2, tall, h2, color, w / 2, y, -h / 2, 0, 0, 0, Math.ceil(w / PLATE));
  slab(w + m, 190 * s, h + m, C.wood, -192 * s);
  slab(w, 3 * s, h, C.ground, -3 * s);
  for (const [lo, hi, rings] of layers)
    b.sheet(
      rings.map(r => r.map(q => new T.Vector2(q.x, -q.y))),
      lo,
      hi,
      C.ground,
      true,
    );
  return b.mesh(true, 'base');
}

// The corners of all blocks of one mesh, as the graphics chip takes them.
// aEdge on a wall: metres along it, its length, metres above its foot, its height. On a roof: metres to the three sides of the triangle, sides inside the roof count as very far, and minus the height. Kept in eighths of a metre, to save memory.
// aBlock: a random turn, the size of the block, a random tint and a second random number, each as a byte. The size is in metres on a tile. On a board it is in steps of bulk(w) metres, so a mass of a table 48.4 km wide holds its size divided by 8.1.
// aStart: when the block comes up, see rise.js.
// normal: the way each side faces. The graphics chip could work it out for each dot, but phones do that badly.
class Corners {
  n = 0; // so many are there
  block = [0, 0, 0, 0]; // aBlock of the next corners
  way = [0, 127, 0]; // and their normal
  constructor(most) {
    this.position = new Float32Array(most * 3);
    this.normal = new Int8Array(most * 4);
    this.color = new Uint8Array(most * 3);
    this.aEdge = new Int16Array(most * 4);
    this.aBlock = new Uint8Array(most * 4);
    this.aStart = new Float32Array(most);
  }
  // one corner at x, y, z with the light l and the four numbers of aEdge. Gives its number
  put(x, y, z, l, a, b, c, d) {
    const { position, normal, color, aEdge, aBlock, block, way } = this,
      i = this.n * 3,
      j = this.n * 4;
    position[i] = x;
    position[i + 1] = y;
    position[i + 2] = z;
    color[i] = color[i + 1] = l * 255;
    color[i + 2] = l * 252;
    aEdge[j] = a;
    aEdge[j + 1] = b;
    aEdge[j + 2] = c;
    aEdge[j + 3] = d;
    for (let k = 0; k < 4; k++) aBlock[j + k] = block[k];
    for (let k = 0; k < 3; k++) normal[j + k] = way[k];
    return this.n++;
  }
  // index: room for the triangles of all blocks
  geometry(index) {
    const g = new T.BufferGeometry(),
      set = (name, size, whole) => g.setAttribute(name, new T.BufferAttribute(this[name], size, whole));
    set('position', 3);
    set('normal', 4, true);
    set('color', 3, true);
    set('aEdge', 4);
    set('aBlock', 4, true);
    set('aStart', 1);
    g.setIndex(new T.BufferAttribute(index, 1));
    g.computeBoundingSphere();
    return g;
  }
}
// the walls of one block, two triangles for each side of its rings. bin: the list that gets the triangles. t: its tint
function walls(corners, bin, [lo, top, rings], t) {
  const H = (top - lo) * 8;
  for (const r of rings)
    for (let i = 0; i < r.length; i++) {
      const a = r[i],
        c = r[(i + 1) % r.length];
      const l = Math.hypot(c.x - a.x, c.y - a.y) || 1,
        L = Math.min(FAR, l * 8);
      corners.way = [(127 * (c.y - a.y)) / l, 0, (127 * (c.x - a.x)) / l];
      const s = corners.put(a.x, lo, -a.y, 0.84 * t, 0, L, 0, H);
      corners.put(c.x, lo, -c.y, 0.84 * t, L, L, 0, H);
      corners.put(c.x, top, -c.y, t, L, L, H, H);
      corners.put(a.x, top, -a.y, t, 0, L, H, H);
      bin.push(s, s + 1, s + 2, s, s + 2, s + 3);
    }
}
// its roof. triangles: how triangulateShape has cut it
function roof(corners, bin, [lo, top, rings], triangles, t) {
  const H = (top - lo) * 8,
    all = rings.flat(),
    after = []; // the corner that follows each one on its ring
  rings.forEach(r => {
    const o = after.length;
    r.forEach((_, i) => after.push(o + ((i + 1) % r.length)));
  });
  const side = (p, q) => (after[p] === q || after[q] === p ? 0 : FAR),
    dist = (P, A, B) =>
      (Math.abs((B.x - A.x) * (P.y - A.y) - (B.y - A.y) * (P.x - A.x)) / (Math.hypot(B.x - A.x, B.y - A.y) || 1)) * 8,
    to = (e, d) => Math.min(32700, e + d);
  corners.way = [0, 127, 0];
  for (const [p, q0, r0] of triangles) {
    const ccw = (all[q0].x - all[p].x) * (all[r0].y - all[p].y) - (all[q0].y - all[p].y) * (all[r0].x - all[p].x) > 0,
      q = ccw ? q0 : r0,
      r = ccw ? r0 : q0,
      A = all[p],
      B = all[q],
      D = all[r],
      e = [side(q, r), side(r, p), side(p, q)];
    bin.push(
      corners.put(A.x, top, -A.y, t, to(e[0], dist(A, B, D)), e[1], e[2], -H),
      corners.put(B.x, top, -B.y, t, e[0], to(e[1], dist(B, D, A)), e[2], -H),
      corners.put(D.x, top, -D.y, t, e[0], e[1], to(e[2], dist(D, A, B)), -H),
    );
  }
}
export class BlockMesh {
  // blocks come sorted, the big ones first. build() makes the mesh, and it is a generator, because a big city takes long
  *build(blocks, { w, h, split = true, cell = 1000 }) {
    const roofs = [];
    let most = 0;
    for (const [, , rs] of blocks) {
      const f = T.ShapeUtils.triangulateShape(rs[0], rs.slice(1));
      most += rs.reduce((a, r) => a + r.length, 0) * 4 + f.length * 3;
      roofs.push(f);
      yield;
    }
    const corners = new Corners(most),
      NX = split ? Math.max(6, Math.round(w / cell)) : 1,
      NZ = split ? Math.max(4, Math.round(h / cell)) : 1,
      bins = Array.from({ length: NX * NZ }, () => []); // one per square of the table
    this.runs = []; // of every block: its bin, its first corner there and how many, and its first corner in the buffers and the one after its last
    this.sunk = new Set(); // the numbers of the ones that went flat for finer ones
    this.gone = new Set(); // the numbers of the hidden ones
    const rnd = dice(7),
      sq = (n, size, max) => Math.max(0, Math.min(max - 1, Math.floor((n / size) * max)));
    for (const [b, block] of blocks.entries()) {
      const [ring] = block[2],
        [{ x, y }] = ring,
        bin = bins[sq(y, h, NZ) * NX + sq(x, w, NX)],
        t = 0.98 + 0.02 * rnd(),
        size = Math.sqrt(Math.abs(T.ShapeUtils.area(ring))),
        first = bin.length,
        from = corners.n;
      corners.block = [(((b * 73) % 239) / 239) * 255, Math.min(255, size / bulk(w)), (((b * 97) % 251) / 251) * 255, (((b * 57) % 241) / 241) * 255];
      walls(corners, bin, block, t);
      roof(corners, bin, block, roofs[b], t);
      this.runs.push([bin, first, bin.length - first, from, corners.n]);
      (bin.blocks ??= []).push(b);
      Object.assign(bin, { drawn: bin.length, seen: true });
      bin.box ??= [Infinity, Infinity, -Infinity, -Infinity];
      for (const { x: e, y: n } of ring) bin.box = [Math.min(bin.box[0], e), Math.min(bin.box[1], n), Math.max(bin.box[2], e), Math.max(bin.box[3], n)];
      yield;
    }
    this.bins = bins.filter(bin => bin.length);
    const g = corners.geometry(new Uint32Array(this.bins.reduce((n, bin) => n + bin.length, 0)));
    let at = 0;
    for (const bin of this.bins) {
      g.index.array.set(bin, at);
      bin.start = at;
      at += bin.length;
    }
    this.root = new T.Group();
    this.whole = standing(g);
    this.root.add(this.whole);
    this.squares = new T.Group();
    this.squares.visible = false;
    if (split) yield* this.#split(g);
    return this;
  }
  // the same blocks again as squares over the same buffers, so a close view skips the squares that are off the screen
  *#split(g) {
    this.root.add(this.squares);
    const { array } = g.attributes.position;
    for (const bin of this.bins) {
      const q = new T.BufferGeometry();
      for (const [name, a] of Object.entries(g.attributes)) q.setAttribute(name, a);
      q.setIndex(g.index);
      q.setDrawRange(bin.start, bin.length);
      const p = new Float32Array(bin.length * 3);
      for (let j = 0; j < p.length; j++) p[j] = array[bin[(j / 3) | 0] * 3 + (j % 3)];
      const s = new T.BufferGeometry();
      s.setAttribute('position', new T.BufferAttribute(p, 3));
      s.computeBoundingSphere();
      q.boundingSphere = s.boundingSphere;
      this.squares.add((bin.mesh = standing(q)));
      // a square that look() has left out still casts its shadow into the picture. A count below zero draws nothing
      bin.mesh.onBeforeRender = () => q.setDrawRange(bin.start, bin.seen ? bin.drawn : -1);
      bin.mesh.onBeforeShadow = () => q.setDrawRange(bin.start, bin.drawn);
      yield;
    }
  }
  // all blocks, or some, lie flat and come up when the wave gets to them, and none before drawing `now`
  rise(wave, now, ids = this.runs.keys()) {
    const { position } = this.whole.geometry.attributes;
    for (const b of ids) {
      const from = this.runs[b][3];
      this.sunk.delete(b);
      this.#start(b, Math.max(now, wave.at(position.getX(from), position.getZ(from))) + (STRAY * ((b * 97) % 251)) / 251);
    }
  }
  // some of them go flat with the wave, to make room for finer ones. One that is not up yet is flat at once
  sink(ids, wave) {
    const { position, aStart } = this.whole.geometry.attributes;
    for (const b of ids) {
      const from = this.runs[b][3];
      if (this.gone.has(b) || this.sunk.has(b)) continue;
      this.sunk.add(b);
      this.#start(b, aStart.array[from] + POP > wave.from ? -1 : -wave.at(position.getX(from), position.getZ(from)));
    }
  }
  #start(b, at) {
    const { aStart } = this.whole.geometry.attributes,
      [, , , from, to] = this.runs[b];
    aStart.array.fill(at, from, to);
    renew(aStart, from, to);
  }
  // takes some blocks out of the picture and puts them back
  hide(ids, on) {
    const bins = new Set();
    for (const b of ids) {
      if (!on && this.sunk.delete(b)) this.#start(b, 0);
      if (this.gone.has(b) === on) continue;
      on ? this.gone.add(b) : this.gone.delete(b);
      bins.add(this.runs[b][0]);
    }
    this.#lay(bins);
  }
  // the first corner of every block, and its triangles
  *spots() {
    const { position } = this.whole.geometry.attributes;
    for (const [, , n, from] of this.runs) yield { x: position.getX(from), z: position.getZ(from), size: n / 3 };
  }
  // leaves out the squares that are not in the picture. sees: a test of a square, whose box is [west, south, east, north] in metres
  look(sees) {
    for (const b of this.bins) b.seen = sees(b);
  }
  // the triangles that look() has kept
  get drawn() {
    return this.bins.reduce((n, b) => n + (b.seen ? b.drawn / 3 : 0), 0);
  }
  // writes some squares again. A square closes up over the gaps, so a hidden block costs nothing
  #lay(bins) {
    const { index } = this.whole.geometry,
      { array } = index;
    let from = Infinity,
      to = 0;
    for (const bin of bins) {
      const end = bin.start + bin.length;
      let at = bin.start;
      for (const b of bin.blocks) {
        if (this.gone.has(b)) continue;
        const [, first, n] = this.runs[b];
        for (let i = 0; i < n; i++) array[at++] = bin[first + i];
      }
      array.fill(0, at, end);
      const mesh = bin.mesh ?? this.whole;
      mesh.geometry.setDrawRange(bin.start, at - bin.start);
      bin.drawn = at - bin.start;
      mesh.visible = at > bin.start;
      from = Math.min(from, bin.start);
      to = Math.max(to, end);
    }
    if (from < to) renew(index, from, to);
  }
  near(on) {
    this.whole.visible = !on;
    this.squares.visible = on;
  }
  shadow(on) {
    this.whole.castShadow = on;
    this.squares.children.forEach(m => {
      m.castShadow = on;
    });
  }
}
