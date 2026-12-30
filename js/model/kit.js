// Kit: collects simple shapes into one mesh, so a whole piece costs one draw call.
import * as T from 'three';
import { CARD as C } from '../data/tokens.js';
import { MAT } from './materials.js';
export { C, MAT };

const M = new T.Matrix4(),
  Q = new T.Quaternion(),
  E = new T.Euler(),
  P = new T.Vector3(),
  S = new T.Vector3(1, 1, 1),
  K = new T.Color();
export const vec = (x, y, z) => new T.Vector3(x, y, z);
const turned = (rx, ry, rz) => Q.setFromEuler(E.set(rx, ry, rz, 'YXZ'));

export class Kit {
  constructor() {
    this.p = [];
    this.n = [];
    this.c = [];
    this.e = [];
  }
  get empty() {
    return !this.p.length;
  }
  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, box = null) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.applyMatrix4(M.compose(P.set(x, y, z), turned(rx, ry, rz), S));
    K.set(color);
    const a = g.attributes.position.array,
      b = g.attributes.normal.array;
    for (let i = 0; i < a.length; i += 3) {
      this.p.push(a[i], a[i + 1], a[i + 2]);
      this.n.push(b[i], b[i + 1], b[i + 2]);
      this.c.push(K.r, K.g, K.b);
    }
    // a box also knows how far each corner is from its own edges, in metres, so a look can draw a line there. Its sides come in the order of BoxGeometry
    const uv = g.attributes.uv?.array;
    for (let i = 0; i < a.length / 3; i++) {
      if (!box) {
        this.e.push(0, 0, 0, 1);
        continue;
      }
      const f = g.groups.findIndex(s => i < s.start + s.count) >> 1,
        w = f ? box[0] : box[2],
        h = f === 1 ? box[2] : box[1];
      this.e.push(uv[i * 2] * w, w, uv[i * 2 + 1] * h, h);
    }
    g.dispose();
    return this;
  }
  box(w, h, d, color, x, y, z, ry = 0, rx = 0, rz = 0, cuts = 1) {
    return this.add(new T.BoxGeometry(w, h, d, cuts, 1, cuts), color, x, y + h / 2, z, rx, ry, rz, [w, h, d]);
  }
  cyl(rt, rb, h, color, x, y, z, seg = 14) {
    return this.add(new T.CylinderGeometry(rt, rb, h, seg), color, x, y + h / 2, z);
  }
  ball(r, color, x, y, z, around = r < 4 ? 8 : 16, down = r < 4 ? 6 : 12) {
    return this.add(new T.SphereGeometry(r, around, down), color, x, y, z);
  }
  dome(r, color, x, y, z, around = 20, down = 10) {
    return this.add(new T.SphereGeometry(r, around, down, 0, 6.3, 0, Math.PI / 2), color, x, y, z);
  }
  // a pyramid with flat sides. r: from its middle to a corner
  cone(r, h, color, x, y, z, sides = 4) {
    const g = new T.ConeGeometry(r, h, sides).toNonIndexed();
    g.computeVertexNormals();
    return this.add(g, color, x, y + h / 2, z, 0, Math.PI / sides, 0);
  }
  // a flat round thing that stands on its edge and faces the viewer: a wheel or a sign
  disc(r, thick, color, x, y, z, seg = 14, turn = 0) {
    return this.add(new T.CylinderGeometry(r, r, thick, seg), color, x, y, z, Math.PI / 2, turn, 0);
  }
  // four wheels, dx and dz from the middle
  wheels(r, thick, dx, dz, x = 0, y = r, z = 0, seg = 14) {
    for (const a of [-dx, dx]) for (const b of [-dz, dz]) this.disc(r, thick, C.ink, x + a, y, z + b, seg);
    return this;
  }
  // a bar of square section between two points
  bar(a, b, t, color) {
    const d = new T.Vector3().subVectors(b, a),
      l = d.length(),
      q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    const g = new T.BoxGeometry(t, l, t).applyQuaternion(q),
      m = a.clone().add(b).multiplyScalar(0.5);
    return this.add(g, color, m.x, m.y, m.z);
  }
  // a gable house: walls and a ridge that runs away from the viewer
  house(w, h, d, roof, color, x, y, z) {
    this.box(w, h, d, color, x, y, z);
    const s = new T.Shape([new T.Vector2(-w / 2 - 1, 0), new T.Vector2(w / 2 + 1, 0), new T.Vector2(0, roof)]);
    return this.add(new T.ExtrudeGeometry(s, { depth: d + 2, bevelEnabled: false }), color, x, y + h, z - d / 2 - 1);
  }
  // hand-made parts from a city file, in its own metres: [name, sizes..., east, north, height]
  part([name, ...a]) {
    const at = ([e, n, y]) => [e, y, -n],
      make = {
        post: ([top, foot, h, ...p]) => this.cyl(top, foot, h, C.card, ...at(p), 20),
        dome: ([r, ...p]) => this.dome(r, C.card, ...at(p)),
        spire: ([r, h, ...p]) => {
          const [x, y, z] = at(p);
          this.add(new T.ConeGeometry(r, h, 4), C.card, x, y + h / 2, z, 0, Math.PI / 4, 0);
        },
        bar: ([t, p, q]) => this.bar(vec(...at(p)), vec(...at(q)), t, C.card),
      };
    make[name](a);
  }
  // a flat sheet with straight sides: a card layer or a piece of land. soft: its sides take the light of its top, so a low step does not look like a crack. rings: the outline first, then the holes, as points [x, z]
  // side: is there a side between these two corners
  sheet(rings, lo, hi, color, soft, side = () => true) {
    K.set(color);
    const put = (x, y, z, nx, ny, nz, e) => {
        this.p.push(x, y, z);
        this.n.push(nx, ny, nz);
        this.c.push(K.r, K.g, K.b);
        this.e.push(...e);
      },
      all = rings.flat(),
      h = hi - lo;
    for (const r of rings)
      r.forEach((a, k) => {
        const b = r[(k + 1) % r.length],
          dx = b.x - a.x,
          dz = b.y - a.y,
          l = Math.hypot(dx, dz) || 1;
        if (!side(a, b)) return;
        for (const [q, y] of [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 0],
          [1, 1],
          [0, 1],
        ])
          put(
            q ? b.x : a.x,
            y ? hi : lo,
            q ? b.y : a.y,
            ...(soft ? [0, 1, 0, [0, 0, 0, 1]] : [-dz / l, 0, dx / l, [q * l, l, y * h, h]]),
          );
      });
    for (const f of T.ShapeUtils.triangulateShape(rings[0], rings.slice(1))) {
      const [a, b, c] = f.map(k => all[k]),
        up = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) < 0;
      for (const q of up ? [a, b, c] : [a, c, b]) put(q.x, hi, q.y, 0, 1, 0, [0, 0, 0, 1]);
    }
    return this;
  }
  // the top of all that is in it
  get high() {
    return this.p.reduce((a, y, i) => (i % 3 === 1 && y > a ? y : a), 0);
  }
  // makes all that is in it shallower and leans it away from the viewer: k units back for every unit up. Floors stay flat
  lean(k, deep) {
    const { p, n } = this;
    for (let i = 0; i < p.length; i += 3) {
      p[i + 2] = p[i + 2] * deep - p[i + 1] * k;
      const z = n[i + 2] / deep,
        y = n[i + 1] + z * k,
        l = Math.hypot(n[i], y, z);
      n[i] /= l;
      n[i + 1] = y / l;
      n[i + 2] = z / l;
    }
    return this;
  }
  geometry() {
    const g = new T.BufferGeometry();
    for (const [name, list, n] of [
      ['position', this.p, 3],
      ['normal', this.n, 3],
      ['color', this.c, 3],
      ['aEdge', this.e, 4],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(list, n));
    this.p = this.n = this.c = this.e = null;
    return g;
  }
  // the same shapes in other places, written into the buffers that a kit like this one has made
  moved(g) {
    for (const [name, list] of [
      ['position', this.p],
      ['normal', this.n],
    ]) {
      g.attributes[name].array.set(list);
      g.attributes[name].needsUpdate = true;
    }
    g.computeBoundingSphere();
  }
  mesh(shadow = true, kind) {
    const m = new T.Mesh(this.geometry(), MAT.solid);
    m.castShadow = m.receiveShadow = shadow;
    if (kind) m.userData.kind = kind;
    return m;
  }
}

// One instanced mesh with an easy "put" call.
export class Instances {
  constructor(geo, mat, n, shadow = false) {
    this.mesh = new T.InstancedMesh(geo, mat, n);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = shadow;
    this.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    this.n = n;
  }
  // soft round shadows that follow small things
  static blobs(n, seg = 16) {
    return new Instances(new T.CircleGeometry(1, seg).rotateX(-Math.PI / 2), MAT.blob, n);
  }
  put(i, x, y, z, ry = 0, sx = 1, sy = sx, sz = sx, rx = 0, rz = 0) {
    M.compose(P.set(x, y, z), turned(rx, ry, rz), S.set(sx, sy, sz));
    S.set(1, 1, 1);
    this.mesh.setMatrixAt(i, M);
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  // pick: which colour an instance gets, by its number
  tint(pick) {
    for (let i = 0; i < this.n; i++) this.mesh.setColorAt(i, K.set(pick(i)));
    this.mesh.instanceColor.needsUpdate = true;
  }
}

const ROW = 64,
  LINE = 1024;
// Every engraved word on a table, drawn into one texture.
export class Lettering {
  constructor(words) {
    const rows = [...new Set(words)],
      c = document.createElement('canvas'),
      g = c.getContext('2d');
    c.width = LINE;
    c.height = ROW * rows.length;
    g.fillStyle = C.ink;
    g.textBaseline = 'middle';
    this.rows = {};
    rows.forEach((t, i) => {
      let s = 44;
      do {
        g.font = `600 ${s}px "Public Sans", sans-serif`;
        s--;
      } while (g.measureText(t).width > LINE - 8);
      g.fillText(t, 2, i * ROW + 33);
      this.rows[t] = [i, g.measureText(t).width + 6];
    });
    this.n = rows.length;
    const tx = new T.CanvasTexture(c);
    tx.colorSpace = T.SRGBColorSpace;
    tx.anisotropy = 4;
    this.mat = new T.MeshBasicMaterial({
      map: tx,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
  }
  // a flat plate of text, height h metres, centred
  plate(t, h, maxW = 1e9) {
    const [i, w] = this.rows[t];
    let W = (h * w) / ROW;
    if (W > maxW) {
      h *= maxW / W;
      W = maxW;
    }
    const g = new T.PlaneGeometry(W, h),
      u = g.attributes.uv,
      a = 1 - i / this.n,
      b = 1 - (i + 1) / this.n,
      r = w / LINE;
    u.setXY(0, 0, a);
    u.setXY(1, r, a);
    u.setXY(2, 0, b);
    u.setXY(3, r, b);
    return new T.Mesh(g, this.mat);
  }
}
