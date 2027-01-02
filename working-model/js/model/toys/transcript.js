import * as T from 'three';
import { C, TOP, Toy, vec } from './toy.js';

// Two people talk. The typewriter writes it down, silences included.
export class Transcript extends Toy {
  static cast = [
    { x: -62, z: 30, turn: 1.2, hat: true, pose: 'nod', y: TOP + 14 },
    { x: 72, z: -4, turn: -1.4, pose: 'lean', y: TOP + 14 },
  ];
  build(k, g) {
    k.box(150, 5, 40, C.wood, -16, TOP + 20, -26);
    for (const x of [-84, 52]) for (const z of [-42, -10]) k.box(5, 20, 5, C.wood, x, TOP, z);
    k.box(30, 7, 20, C.ink, -8, TOP + 25, -24);
    k.box(26, 5, 8, C.ink, -8, TOP + 31, -30);
    k.add(new T.CylinderGeometry(2.8, 2.8, 36, 12), C.card, -8, TOP + 38, -30, 0, 0, Math.PI / 2);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) k.cyl(1.3, 1.3, 1.4, C.card, -18 + i * 4, TOP + 32, -19 + r * 4, 8);
    k.cyl(12, 12, 14, C.card, -62, TOP, 30, 20);
    k.cyl(12, 12, 14, C.card, 72, TOP, -4, 20);
    // the strip: up from the roller, over the front of the bench and along the floor
    const pts = [
        [-30, 38],
        [-29, 46],
        [-24, 49],
        [-16, 45],
        [-7, 32],
        [0, 14],
        [8, 3],
        [22, 1],
        [46, 1],
        [66, 1],
      ].map(([z, y]) => vec(0, TOP + y, z)),
      cv = new T.CatmullRomCurve3(pts),
      n = 60,
      len = cv.getLength(),
      pos = [],
      uv = [],
      idx = [],
      nor = [];
    for (let i = 0; i <= n; i++) {
      const p = cv.getPointAt(i / n);
      for (const s of [-1, 1]) {
        pos.push(-8 + s * 13, p.y, p.z);
        uv.push(s < 0 ? 0 : 1, ((i / n) * len) / 104);
        nor.push(0, 1, 0);
      }
      if (i < n) {
        const a = i * 2;
        idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    const q = new T.BufferGeometry();
    q.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    q.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    q.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    q.setIndex(idx);
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 1024;
    const x = c.getContext('2d');
    x.fillStyle = C.card;
    x.fillRect(0, 0, 256, 1024);
    x.fillStyle = C.ink;
    x.font = '600 46px "Public Sans",sans-serif';
    ['A: so', '(0.4)', 'B: well', '(1.2)', 'A: go on', '(0.3)', 'B: no', '(2.0)'].forEach((s, i) =>
      x.fillText(s, s[0] === '(' ? 84 : 14, 84 + i * 128),
    );
    this.tx = new T.CanvasTexture(c);
    this.tx.colorSpace = T.SRGBColorSpace;
    this.tx.wrapT = T.RepeatWrapping;
    this.tx.anisotropy = 4;
    const m = new T.Mesh(q, new T.MeshLambertMaterial({ map: this.tx, side: T.DoubleSide }));
    g.add(m);
  }
  step(dt) {
    this.t += dt;
    const beat = this.t % 5;
    if (beat < 3.4) this.tx.offset.y -= dt * 0.055;
  } // the pause is part of the record
}
