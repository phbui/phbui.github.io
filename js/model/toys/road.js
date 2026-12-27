import * as T from 'three';
import { TAU } from '../../core/math.js';
import { MAT } from '../kit.js';
import { C, Instances, Kit, TOP, Toy, damp } from './toy.js';

// Toy cars on an oval. A marshal corrects speeding, tailgating and hard braking.
export class Road extends Toy {
  static cast = [
    { x: 0, z: 0, turn: 0, hat: true, pose: 'marshal', y: TOP + 20 },
    { x: -98, z: 58, turn: 0.5, pose: 'nod' },
  ];
  build(k, g) {
    const L = 48,
      R = 40;
    this.L = L;
    this.R = R;
    this.len = 4 * L + TAU * R;
    const path = r => {
      const s = new T.Path();
      s.moveTo(-L, -r);
      s.lineTo(L, -r);
      s.absarc(L, 0, r, -Math.PI / 2, Math.PI / 2, false);
      s.lineTo(-L, r);
      s.absarc(-L, 0, r, Math.PI / 2, Math.PI * 1.5, false);
      return s;
    };
    const o = new T.Shape(path(R + 13).getPoints(20));
    o.holes = [path(R - 13).reverse?.() ?? path(R - 13)];
    k.add(new T.ShapeGeometry(o, 20).rotateX(-Math.PI / 2), C.road, 0, TOP + 0.5, 0);
    for (let i = 0; i < 26; i++) {
      const [x, z, a] = this.where((i / 26) * this.len);
      k.box(6, 0.4, 1.1, C.card, x, TOP + 0.6, z, a);
    }
    // the marshal's stool, and the sign she lifts
    k.cyl(9, 11, 5, C.wood, 0, TOP, 0, 18);
    k.cyl(2, 3, 14, C.wood, 0, TOP + 5, 0, 10);
    k.cyl(8, 8, 2.4, C.wood, 0, TOP + 18, 0, 18);
    this.seat = TOP + 20;
    const p = new Kit();
    p.cyl(0.9, 0.9, 24, C.ink, 0, 0, 0, 8);
    p.disc(8, 1.4, C.ink, 0, 29, 0, 24).disc(6.6, 1.7, C.card, 0, 29, 0, 24);
    this.sign = p.mesh();
    this.sign.position.set(7, this.seat + 11, 2);
    const c = new Kit();
    c.box(19, 5.5, 10, C.card, 0, 2.2, 0);
    c.box(10, 4.6, 8.6, C.ink, -1, 7.7, 0);
    c.box(9.4, 1.2, 8.8, C.card, -1, 12.2, 0);
    c.wheels(2.6, 1.8, 6, 4.6);
    this.cars = new Instances(c.geometry(), MAT.solid, 5);
    this.blob = Instances.blobs(5);
    this.s = [0, 0.2, 0.4, 0.6, 0.8].map(v => ({ s: v * this.len, v: 30 }));
    this.lift = 1;
    g.add(this.cars.mesh, this.blob.mesh, this.sign);
    this.step(0);
  }
  where(s) {
    const { L, R } = this;
    s = ((s % this.len) + this.len) % this.len;
    if (s < 2 * L) return [-L + s, R, 0];
    s -= 2 * L;
    const h = Math.PI * R;
    if (s < h) {
      const a = s / R;
      return [L + Math.sin(a) * R, Math.cos(a) * R, a];
    }
    s -= h;
    if (s < 2 * L) return [L - s, -R, Math.PI];
    s -= 2 * L;
    const a = s / R;
    return [-L - Math.sin(a) * R, -Math.cos(a) * R, Math.PI + a];
  }
  step(dt) {
    this.t += dt;
    const n = 5,
      gap = this.len / n;
    this.s.forEach((c, i) => {
      const f = this.s[(i + 1) % n],
        d = (((f.s - c.s) % this.len) + this.len) % this.len;
      let want = this.on ? 46 + 44 * Math.sin(this.t * (0.7 + i * 0.23) + i * 2.1) : 30 + (d - gap) * 0.5;
      if (d < 26) want = Math.min(want, f.v * (d < 21 ? 0.5 : 1));
      want = Math.max(this.on ? 2 : 8, want);
      c.v = damp(c.v, want, this.on ? 6 : 2.5, dt);
      c.s += Math.min(c.v * dt, Math.max(0, d - 20));
      const [x, z, a] = this.where(c.s),
        sway = this.on ? Math.sin(this.t * 7 + i) * 0.13 : 0;
      this.cars.put(i, x, TOP + 0.6, z, a + sway);
      this.blob.put(i, x + 3, TOP + 0.8, z - 1, a, 11, 1, 6.5);
    });
    this.lift = damp(this.lift, this.on ? 0 : 1, 4, dt);
    this.sign.rotation.z = -(1 - this.lift) * 2.3 - (this.on ? 0 : Math.sin(this.t * 1.4) * 0.05);
  }
  // where the marshal looks: at the first car, or away while she has a break
  watch() {
    const [x, z] = this.where(this.s[0].s);
    return this.on ? { ry: 2.6, rx: 0.14 } : { ry: Math.atan2(x, z), rx: 0 };
  }
}
