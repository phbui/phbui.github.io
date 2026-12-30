import { C, TOP, Toy } from './toy.js';

// A runway with five models and two rows of seats.
export class Runway extends Toy {
  static cast = [
    ...[0, 1, 2, 3, 4].map(i => ({ x: -38 + i * 26, z: -4, turn: Math.PI / 2, pose: 'strut', y: TOP + 7 })),
    { x: 60, z: 46, turn: Math.PI, pose: 'nod' },
  ];
  build(k) {
    k.box(60, 66, 26, C.card, -78, TOP, -46);
    k.box(22, 36, 2, C.ink, -78, TOP, -32);
    k.box(150, 7, 30, C.card, 14, TOP, -4);
    k.box(30, 7, 50, C.card, -76, TOP, -8);
    for (const z of [-34, 26]) for (let i = 0; i < 7; i++) k.box(9, 9, 9, C.wood, -46 + i * 20, TOP, z);
    for (const x of [-52, 84]) {
      k.cyl(1.4, 1.4, 60, C.ink, x, TOP, -46, 8);
      k.box(12, 8, 8, C.ink, x, TOP + 58, -42);
    }
    k.box(138, 2, 2, C.ink, 16, TOP + 59, -46);
  }
}
