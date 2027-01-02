import { C, TOP, Toy } from './toy.js';

// A small stage with a screen and a lectern, for a work that was shown somewhere.
export class Stage extends Toy {
  static cast = [
    { x: 40, z: -12, turn: 0.4, pose: 'nod', y: TOP + 8 },
    { x: -46, z: 34, turn: Math.PI, pose: 'lean' },
    { x: 23, z: 56, turn: Math.PI, pose: 'still' },
  ];
  build(k) {
    k.box(150, 8, 70, C.wood, 0, TOP, -28);
    k.box(96, 54, 3, C.ink, -8, TOP + 20, -52);
    k.box(88, 46, 1, C.card, -8, TOP + 24, -50);
    for (const x of [-46, 30]) k.cyl(1.6, 1.6, 14, C.ink, x, TOP + 8, -52, 8);
    for (let i = 0; i < 3; i++) k.box([50, 34, 42][i], 3, 0.8, C.ink, -8, TOP + 56 - i * 11, -49.2);
    k.box(16, 24, 12, C.wood, 54, TOP + 8, -20);
    k.box(20, 2.4, 16, C.card, 54, TOP + 32, -20, 0, 0.3);
    for (const z of [30, 52]) for (let i = 0; i < 6; i++) k.box(12, 9, 10, C.wood, -58 + i * 23, TOP, z);
  }
}
