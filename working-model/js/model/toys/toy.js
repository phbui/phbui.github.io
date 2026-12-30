// A toy fills one stand of 240 by 160 metres. One toy is one subclass of Toy and one line in index.js. It holds its shapes, its movement, its words and its citizens.
import { damp, dice } from '../../core/math.js';
import { C, Instances, Kit, vec } from '../kit.js';
import { System } from '../system.js';
export { C, Instances, Kit, vec, damp };

export const TOP = 22; // the floor of a stand, above the bottom of its board
export const rnd = dice(11);
const STEP = 1 / 30; // the longest step a toy may take, in seconds

export class Toy extends System {
  static words = []; // engraved words it needs
  static cast = []; // citizens: { x, z, turn, hat, pose, y }. y is the height they stand at
  on = false;
  // kit: shapes that stand still. group: anything else. works: how many works share the stand
  constructor({ kit, group, letters, works }) {
    super();
    this.build(kit, group, letters, works.length);
  }
  build() {}
  // it moves with every picture, and only with every new drawing when it is far away. A long wait is cut into short steps. Out of the picture it stands still, and goes on from there. away: the level says so
  update(dt, { live, wide, drawing }) {
    if (this.away) {
      this.due = 0;
      return;
    }
    this.due = live ? (this.due ?? 0) + dt : 0;
    if (this.due && (!wide || drawing)) {
      for (let n = Math.ceil(this.due / STEP), i = 0; i < n; i++) this.step(this.due / n);
      this.due = 0;
    }
    this.far(wide);
  }
  // some toys only stand there
  get moves() {
    return this.step !== System.prototype.step;
  }
  far() {}
  toggle(on) {
    this.on = on;
  }
  // jump to the end state, for reduced motion
  settle() {
    for (let i = 0; i < 90; i++) this.step(STEP);
  }
  // one beat of a scene, and who speaks
  play() {}
  speak() {}
  // an engraved plate on the piece
  engrave(group, letters, word, h, maxW, x, y, z) {
    const p = letters.plate(word, h, maxW);
    p.position.set(x, y, z);
    group.add(p);
  }
}

// the scanner's van, which two streets use
export function van(scale = 1, shadow = true) {
  const v = new Kit();
  v.box(26, 13, 13, C.card, 0, 3, 0).box(7, 5, 13.4, C.ink, 9, 10, 0);
  v.cyl(1, 1, 12, C.ink, -5, 16, 0, 8).cyl(3.6, 3.6, 5, C.ink, -5, 28, 0).wheels(3.2, 2, 8, 6);
  const m = v.mesh(shadow);
  m.scale.setScalar(scale);
  return m;
}
