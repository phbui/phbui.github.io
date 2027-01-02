import * as T from 'three';
import { MAT } from '../kit.js';
import { C, Instances, Kit, TOP, Toy, damp, van } from './toy.js';

// A van drives a street, and every sign behind it gains an outlined copy.
export class Van extends Toy {
  static cast = [
    { x: 58, z: 46, turn: -0.4, pose: 'still' },
    { x: -62, z: 46, turn: 0.2, pose: 'look' },
  ];
  build(k, g) {
    k.box(212, 0.6, 34, C.road, 0, TOP, 8);
    for (let i = -4; i <= 4; i++) k.box(11, 0.3, 1.5, C.card, i * 23, TOP + 0.6, 8);
    for (const [x, w, h] of [
      [-84, 34, 30],
      [-44, 32, 42],
      [-4, 36, 26],
      [38, 32, 48],
      [80, 38, 34],
    ])
      k.box(w, h, 26, C.card, x, TOP, -44);
    const sign = (kit, solid) => {
      kit.cyl(0.9, 0.9, 26, C.ink, 0, 0, 0, 8);
      if (solid) {
        kit.disc(8, 1.4, C.ink, 0, 32, 0, 8, Math.PI / 8).disc(6.6, 1.8, C.card, 0, 32, 0, 8, Math.PI / 8);
      } else kit.add(new T.TorusGeometry(7.6, 0.8, 4, 8), C.ink, 0, 32, 0, 0, 0, Math.PI / 8);
      return kit;
    };
    this.x = [-80, -40, 0, 40, 80];
    const s = new Kit();
    sign(s, true);
    this.signs = new Instances(s.geometry(), MAT.solid, 5, true);
    this.x.forEach((x, i) => this.signs.put(i, x, TOP, 34, 0, i === 3 ? 1.5 : 1));
    const c = new Kit();
    sign(c, false);
    this.copy = new Instances(c.geometry(), MAT.solid, 5);
    this.k = [0, 0, 0, 0, 0];
    this.van = van(1.15, false);
    this.blob = Instances.blobs(1);
    g.add(this.signs.mesh, this.copy.mesh, this.van, this.blob.mesh);
    this.t = 5.6;
    this.step(0);
  }
  step(dt) {
    this.t += dt;
    const u = this.t % 11,
      x = -92 + 184 * Math.min(1, u / 8),
      hide = u > 9.6;
    this.van.position.set(x, TOP + 0.6, 8);
    this.blob.put(0, x + 4, TOP + 0.8, 6, 0, 18, 1, 9);
    this.x.forEach((q, i) => {
      this.k[i] = damp(this.k[i], !hide && x > q + 4 ? 1 : 0, 7, dt);
      const s = (i === 3 ? 1.5 : 1) * Math.max(0.001, this.k[i]);
      this.copy.put(i, q + 5, TOP, 38, 0.12, s);
    });
  }
}
