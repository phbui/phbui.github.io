import { C, TOP, Toy, vec } from './toy.js';

// Three plain toy robots round one box. They stand for no real machine.
export class Robots extends Toy {
  build(k) {
    const v = (a, b, c) => vec(a, b, c);
    k.box(44, 40, 44, C.wood, 0, TOP, -6);
    k.box(46, 4, 46, C.card, 0, TOP + 18, -6);
    k.box(30, 10, 20, C.card, -64, TOP + 62, -20);
    for (const x of [-22, 22])
      for (const z of [-16, 16]) {
        k.bar(v(-64, TOP + 68, -20), v(-64 + x, TOP + 70, -20 + z), 2.6, C.ink);
        k.cyl(12, 12, 1.6, C.red, -64 + x, TOP + 71, -20 + z, 18);
      }
    k.cyl(1.2, 1.2, 62, C.ink, -64, TOP, -20, 6);
    k.box(46, 20, 30, C.card, 62, TOP + 10, -20);
    k.box(18, 12, 18, C.red, 56, TOP + 30, -20);
    for (const x of [-15, 15]) for (const z of [-17, 17]) k.disc(10, 7, C.ink, 62 + x, TOP + 10, -20 + z, 16);
    k.box(40, 16, 20, C.card, 0, TOP + 28, 50);
    k.box(14, 13, 14, C.red, 24, TOP + 38, 50);
    for (const x of [-15, 15])
      for (const z of [-8, 8]) {
        k.bar(v(x, TOP + 30, 50 + z), v(x + 5, TOP + 15, 50 + z), 4, C.ink);
        k.bar(v(x + 5, TOP + 15, 50 + z), v(x, TOP, 50 + z), 4, C.ink);
      }
  }
}
