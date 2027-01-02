import { TAU } from '../../core/math.js';
import { MAT } from '../kit.js';
import { C, Instances, Kit, TOP, Toy, damp, rnd, van, vec } from './toy.js';

// One street, outlined twice. The ink outlines never match the card houses. The shaded margin stays.
export class Scan extends Toy {
  static cast = [
    { x: 98, z: 14, turn: -1.2, pose: 'lean' },
    { x: -32, z: 20, turn: 0.3, pose: 'nod' },
  ];
  build(k, g) {
    k.box(212, 0.6, 26, C.road, 0, TOP, 0);
    for (let i = -4; i <= 4; i++) k.box(10, 0.3, 1.4, C.card, i * 23, TOP + 0.6, 0);
    this.h = [];
    const o = new Kit(),
      w = 40,
      h = 22,
      d = 30,
      r = 17,
      q = vec,
      t = 1.3;
    for (const z of [-d / 2, d / 2]) {
      for (const x of [-w / 2, w / 2]) {
        o.bar(q(x, 0, z), q(x, h, z), t, C.ink);
        o.bar(q(x, h, z), q(0, h + r, z), t, C.ink);
      }
      o.bar(q(-w / 2, 0.6, z), q(w / 2, 0.6, z), t, C.ink);
    }
    for (const x of [-w / 2, w / 2]) for (const y of [0.6, h]) o.bar(q(x, y, -d / 2), q(x, y, d / 2), t, C.ink);
    o.bar(q(0, h + r, -d / 2), q(0, h + r, d / 2), t, C.ink);
    for (const z of [-38, 38])
      for (const x of [-66, 0, 66]) {
        k.house(w, h, d, r, C.card, x, TOP, z);
        k.box(w + 22, 0.5, d + 20, C.path, x, TOP, z);
        const a = rnd() * TAU,
          m = 6.5 + rnd() * 2;
        this.h.push({ x, z, dx: 0, dz: 0, a: 0, tx: Math.cos(a) * m, tz: Math.sin(a) * m, ta: 0.05 });
      }
    this.ink = new Instances(o.geometry(), MAT.solid, 6);
    g.add(this.ink.mesh);
    this.van = van();
    this.van.position.set(-88, TOP + 0.6, 0);
    g.add(this.van);
    this.run = 1;
    this.settle();
  }
  toggle() {
    this.run = 0;
    for (const h of this.h) {
      h.a0 = Math.atan2(h.tz, h.tx);
      const a = h.a0 + 1.6 + rnd() * 2.6,
        m = 6 + rnd() * 4;
      h.nx = Math.cos(a) * m;
      h.nz = Math.sin(a) * m;
      h.na = (rnd() - 0.5) * 0.16;
      h.done = false;
    }
  }
  step(dt) {
    this.t += dt;
    if (this.run < 1) this.run = Math.min(1, this.run + dt / 2.6);
    const e = this.run * this.run * (3 - 2 * this.run),
      dir = this.flip ? -1 : 1,
      x = (-88 + 176 * e) * dir;
    this.van.position.x = x;
    this.van.rotation.y = this.flip ? Math.PI : 0;
    this.h.forEach((h, i) => {
      if (h.done === false && (x - h.x) * dir > 0) {
        h.done = true;
        h.tx = h.nx;
        h.tz = h.nz;
        h.ta = h.na;
      }
      h.dx = damp(h.dx, h.tx, 5, dt);
      h.dz = damp(h.dz, h.tz, 5, dt);
      h.a = damp(h.a, h.ta, 5, dt);
      this.ink.put(i, h.x + h.dx, TOP + 0.8, h.z + h.dz, h.a);
    });
    if (this.run === 1 && this.h[0].done !== undefined && this.h.every(h => h.done)) {
      this.flip = !this.flip;
      this.h.forEach(h => {
        h.done = undefined;
      });
    }
  }
}
