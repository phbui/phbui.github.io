import { C, TOP, Toy } from './toy.js';

// One framed page per work.
export class Pages extends Toy {
  build(k, g, L, n) {
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * 50,
        z = i % 2 ? -22 : 14;
      k.box(40, 54, 3, C.wood, x, TOP + 10, z, 0, -0.14);
      k.box(34, 47, 1, C.card, x, TOP + 13.5, z + 1.8, 0, -0.14);
      for (let j = 0; j < 4; j++)
        k.box(j ? 24 - j * 4 : 16, 2.4, 0.8, j ? C.ink : C.red, x - 3, TOP + 50 - j * 9, z - 2.4 + j * 1.3, 0, -0.14);
      for (const s of [-14, 14]) k.box(3, 14, 12, C.ink, x + s, TOP, z);
    }
  }
}
