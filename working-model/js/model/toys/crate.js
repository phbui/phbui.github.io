import { C, TOP, Toy } from './toy.js';

// One wooden crate.
export class Crate extends Toy {
  static cast = [{ x: 62, z: 30, turn: -0.6, pose: 'look' }];
  build(k) {
    k.box(70, 54, 60, C.wood, 0, TOP, 0);
    for (const y of [0, 24, 48]) k.box(74, 6, 64, C.pale, 0, TOP + y, 0);
    for (const x of [-34, 34]) k.box(6, 54, 64, C.pale, x, TOP, 0);
    k.box(26, 16, 1, C.card, 0, TOP + 31, 32.4);
  }
}
