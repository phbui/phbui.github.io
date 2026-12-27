import { C, TOP, Toy } from './toy.js';

// A kiosk that answers questions, and a queue.
export class Kiosk extends Toy {
  static words = ['ASK ME ANYTHING'];
  static cast = [
    { x: 40, z: 48, turn: -2.2, pose: 'still' },
    { x: 58, z: 48, turn: -1.9, pose: 'still' },
    { x: 76, z: 48, turn: -1.6, pose: 'look' },
    { x: 0, z: 44, turn: Math.PI, pose: 'lean' },
  ];
  build(k, g, L) {
    k.box(54, 62, 44, C.card, 0, TOP, -10);
    k.box(64, 5, 54, C.card, 0, TOP + 62, -10);
    k.box(30, 24, 2, C.ink, 0, TOP + 26, 12.2);
    k.box(40, 3, 12, C.wood, 0, TOP + 22, 17);
    k.box(48, 12, 2, C.card, 0, TOP + 68, 14);
    this.engrave(g, L, 'ASK ME ANYTHING', 9, 44, 0, TOP + 74, 15.4);
    for (let i = 0; i < 4; i++) k.cyl(1.4, 1.4, 12, C.ink, 40 + i * 14, TOP, 34, 8);
    k.box(44, 1.2, 1.2, C.ink, 61, TOP + 10, 34);
  }
}
