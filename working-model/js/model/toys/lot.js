import { C, TOP, Toy } from './toy.js';

// An empty lot behind a fence, and three signs that ask the questions.
export class Lot extends Toy {
  static words = ['LAND', 'ZONING', 'MONEY'];
  static cast = [
    { x: -26, z: 6, turn: 0, hat: true, pose: 'lean' },
    { x: 44, z: 30, turn: -0.8, pose: 'nod' },
  ];
  build(k, g, L) {
    k.box(120, 0.8, 84, C.dust, -26, TOP, 4);
    for (let i = 0; i <= 8; i++) {
      const x = -86 + i * 15;
      k.box(2.4, 11, 2.4, C.wood, x, TOP, -38);
      if (i !== 4) k.box(2.4, 11, 2.4, C.wood, x, TOP, 46);
    }
    k.box(122, 2, 1.6, C.wood, -26, TOP + 7, -38);
    for (const x of [-60, 9]) k.box(46, 2, 1.6, C.wood, x - 3, TOP + 7, 46);
    for (const x of [-86, 34]) {
      for (let i = 1; i < 6; i++) k.box(2.4, 11, 2.4, C.wood, x, TOP, -38 + i * 14);
      k.box(1.6, 2, 84, C.wood, x, TOP + 7, 4);
    }
    Lot.words.forEach((t, i) => {
      const x = 74,
        z = -42 + i * 40;
      k.cyl(1.6, 1.6, 40, C.ink, x, TOP, z, 8);
      k.box(46, 15, 2.6, C.card, x, TOP + 30, z + 1);
      this.engrave(g, L, t, 12, 42, x, TOP + 37.5, z + 2.6);
    });
  }
}
