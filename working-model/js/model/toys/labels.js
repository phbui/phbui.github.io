import { C, TOP, Toy } from './toy.js';

// A shop, and the jar it puts labels on.
export class Labels extends Toy {
  static words = ['LABELS', 'JAR'];
  static cast = [{ x: 8, z: 32, turn: 1.2, pose: 'look' }];
  build(k, g, L) {
    k.box(76, 44, 44, C.card, -10, TOP, -18);
    k.box(84, 5, 50, C.card, -10, TOP + 44, -18);
    k.box(16, 28, 2, C.ink, -30, TOP, 4.6);
    k.box(34, 20, 2, C.ink, 4, TOP + 12, 4.6);
    k.cyl(17, 17, 36, C.card, 40, TOP, 26, 28);
    k.cyl(14, 17, 5, C.card, 40, TOP + 36, 26, 28);
    k.cyl(15.5, 15.5, 8, C.ink, 40, TOP + 41, 26, 28);
    k.cyl(17.6, 17.6, 17, C.wood, 40, TOP + 9, 26, 28);
    this.engrave(g, L, 'LABELS', 10, 60, -10, TOP + 38, 5.6);
    this.engrave(g, L, 'JAR', 11, 26, 40, TOP + 17.5, 44);
  }
}
