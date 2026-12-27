import { C, TOP, Toy, vec } from './toy.js';

// Four beds of beans on their poles.
export class Garden extends Toy {
  static cast = [
    { x: 0, z: 0, turn: 0, pose: 'lean' },
    { x: 0, z: 50, turn: Math.PI, pose: 'nod' },
  ];
  build(k) {
    for (const x of [-52, 52])
      for (const z of [-30, 32]) {
        k.box(80, 10, 40, C.wood, x, TOP, z);
        k.box(74, 1, 34, C.soil, x, TOP + 9.6, z);
        for (let i = 0; i < 4; i++) {
          const p = x - 27 + i * 18,
            v = (a, b, c) => vec(a, b, c);
          for (const o of [-8, 8]) k.bar(v(p, TOP + 10, z + o), v(p, TOP + 46, z), 1.3, C.ink);
          for (let j = 0; j < 3; j++) k.ball(3.2, C.card, p + (j % 2 ? 2 : -2), TOP + 18 + j * 9, z + 6 - j * 2.4);
        }
        k.bar(vec(x - 30, TOP + 44, z), vec(x + 30, TOP + 44, z), 1.3, C.ink);
      }
  }
}
