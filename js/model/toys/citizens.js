import * as T from 'three';
import { C, Instances, Kit, MAT, vec } from '../kit.js';
import { System } from '../system.js';
import { TOP } from './toy.js';

const S = 30 / 24, // they are 30 m tall, which is why the about card apologises
  CYCLE = 30, // two poses and the two changes between them, in drawings of six a second
  HOLD = 14,
  HOP = 1.25,
  SHOULDER = 14 * S;
// what each pose does with the held value two (0 or 1) and the toy it belongs to
const POSES = {
  still: () => ({}),
  nod: two => ({ head: two * 0.22 }),
  lean: two => ({ rz: (two - 0.5) * 0.16 }),
  look: two => ({ turn: (two - 0.5) * 0.9 }),
  strut: two => ({ rz: (two - 0.5) * 0.13, hop: two === 0.5 ? 2 : 0 }),
  marshal: (_, toy) => toy.watch(),
};

// Every citizen of a table. Capsule body, big ball head, one hat, no face.
export class Citizens extends System {
  constructor(homes, root) {
    super();
    this.list = homes.flatMap(home => home.toy.constructor.cast.map(c => ({ home, y: TOP, ...c })));
    const n = this.list.length,
      hat = new Kit();
    this.body = new Instances(new T.CapsuleGeometry(3.6 * S, 9 * S, 3, 12).translate(0, 8 * S, 0), MAT.card, n, true);
    this.head = new Instances(new T.SphereGeometry(4.4 * S, 14, 10).translate(0, 17.5 * S, 0), MAT.skin, n, true);
    hat.cyl(3.3 * S, 3.4 * S, 4 * S, C.white, 0, 20.6 * S, 0).cyl(4.9 * S, 4.9 * S, 0.8 * S, C.white, 0, 20.2 * S, 0);
    this.hat = new Instances(hat.geometry(), MAT.tinted, n, true);
    if (n) this.hat.tint(i => (this.list[i].hat ? C.red : C.ink));
    this.parts = [this.body, this.head, this.hat];
    this.at = vec(0, 0, 0);
    for (const p of this.parts) root.add(p.mesh);
    this.step(0);
  }
  // in a scene only the speaker moves, and no citizen speaks
  update(dt, { live, wide, still, drawing, n, scene }) {
    if (live && !still && !wide && !scene && drawing) this.step(n);
    for (const p of this.parts) p.mesh.visible = !wide;
  }
  // a citizen holds a pose for over two seconds, changes in one or two drawings and holds again. n: the number of the drawing.
  // Half of them change on even drawings and half on odd ones, so they never all jump together
  step(n) {
    this.list.forEach((f, i) => {
      if ((n + i) % 2 && this.drawn) return;
      const u = ((n >> 1) + i * 11) % CYCLE,
        two = u < HOLD ? 0 : u === HOLD || u === CYCLE - 1 ? 0.5 : 1;
      const { rx = 0, rz = 0, turn = 0, ry = f.turn + turn, hop = 0, head = 0 } = POSES[f.pose](two, f.home.toy),
        { group } = f.home,
        p = this.at.set(f.x, f.y + hop, f.z).applyMatrix4(group.matrix),
        a = ry + group.rotation.y,
        tall = hop ? HOP : 1, // a hop stretches the body for one drawing and keeps its volume
        thin = 1 / Math.sqrt(tall);
      this.body.put(i, p.x, p.y, p.z, a, thin, tall, thin, rx, rz);
      for (const part of [this.head, this.hat]) part.put(i, p.x, p.y + (tall - 1) * SHOULDER, p.z, a, 1, 1, 1, rx + head, rz);
    });
    this.drawn = true;
    this.n = n;
  }
  // their stands have moved
  again() {
    this.drawn = false;
    this.step(this.n);
  }
}
