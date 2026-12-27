// One small landmark for every town on the world map. Each entry draws one into a Kit, and a town without an entry gets the plain figure.
// It stands on a round foot 120 units wide, its floor is y 0 and its front is +z. With the foot it stays under 400 triangles.
// To swap one, change its entry here. To add one, add a line under the id of the city.
import { Vector2 } from 'three';
import { C, vec } from './kit.js';

const both = act => [-1, 1].forEach(act);

export const PLAIN = k => k.cyl(20, 36, 12, C.card, 0, 0, 0, 12).cyl(9, 22, 62, C.card, 0, 12, 0, 12).cyl(22, 22, 7, C.red, 0, 74, 0, 12).ball(23, C.card, 0, 100, 0, 10, 7);

export const LANDMARKS = {
  // the state house: red brick, white columns and a gold dome
  boston: k => {
    k.box(104, 10, 72, C.pale, 0, 0, 0).box(100, 44, 42, C.red, 0, 10, -8);
    k.box(62, 16, 16, C.white, 0, 10, 20).box(68, 9, 20, C.white, 0, 56, 19);
    for (let i = 0; i < 5; i++) k.box(6, 30, 6, C.white, -26 + i * 13, 26, 24);
    k.box(56, 18, 36, C.red, 0, 54, -8).cyl(26, 26, 15, C.white, 0, 72, -8, 10);
    k.dome(30, C.gold, 0, 87, -8, 12, 4).cyl(5, 6, 13, C.white, 0, 114, -8, 6).cone(6, 15, C.gold, 0, 127, -8, 6);
  },
  // union station: a white hall between two tall white towers
  worcester: k => {
    k.box(112, 8, 66, C.pale, 0, 0, 0).box(64, 46, 40, C.white, 0, 8, -4).box(70, 7, 44, C.glass, 0, 54, -4);
    for (const x of [-20, 0, 20]) k.box(11, 28, 3, C.window, x, 14, 17);
    both(s => {
      const x = s * 40;
      k.box(28, 88, 28, C.white, x, 8, 4).box(13, 30, 3, C.window, x, 58, 18).box(34, 6, 34, C.card, x, 96, 4);
      k.box(20, 26, 20, C.white, x, 102, 4).box(9, 17, 3, C.window, x, 106, 14).cone(16, 26, C.glass, x, 128, 4);
    });
  },
  // a stepped office tower of the 1930s with a mast
  newyork: k => {
    k.box(96, 18, 66, C.dull, 0, 0, 0).box(76, 24, 52, C.card, 0, 18, 0).box(56, 64, 40, C.card, 0, 42, 0);
    k.box(42, 15, 32, C.card, 0, 106, 0).box(27, 11, 24, C.dull, 0, 121, 0);
    for (const x of [-16, 0, 16]) k.box(7, 62, 3, C.chassis, x, 42, 20);
    k.cyl(5, 9, 16, C.dull, 0, 132, 0, 8).cyl(0.8, 3, 26, C.ink, 0, 148, 0, 5);
  },
  // the four glass pyramids of the conservatory
  edmonton: k => {
    k.box(34, 9, 34, C.pale, 0, 0, 0);
    for (const [x, z, r, h, c] of [
      [-22, -20, 42, 74, C.glass],
      [30, -14, 34, 58, C.gold],
      [-32, 24, 28, 46, C.gold],
      [18, 26, 36, 62, C.glass],
    ]) {
      const s = r * Math.SQRT1_2;
      k.cone(r, h, c, x, 0, z);
      both(a => k.bar(vec(x + a * s, 0, z + s), vec(x, h, z), 3.4, C.white));
      k.bar(vec(x - s, 2, z + s), vec(x + s, 2, z + s), 3.4, C.white);
    }
  },
  // three hotel towers that carry one long deck
  singapore: k => {
    k.box(108, 12, 50, C.pale, 0, 0, 4);
    for (const x of [-38, 0, 38]) {
      k.box(21, 96, 26, C.glass, x, 12, 0);
      both(s => k.box(4, 98, 29, C.white, x + s * 11, 12, 0));
      for (const y of [36, 60, 84]) k.box(18, 4, 3, C.white, x, y, 13);
    }
    const hull = [[-60, 0], [-46, 15], [46, 15], [72, 0], [46, -15], [-46, -15]];
    k.sheet([hull.map(p => new Vector2(...p))], 110, 121, C.white);
    for (const x of [-34, 0, 34]) k.box(18, 7, 12, C.leaf, x, 121, 0);
  },
  // one of the yellow bridges over the river
  pittsburgh: k => {
    const T = 34,
      deck = 30,
      sag = [[-58, 32], [-T, 92], [-T / 2.6, 52], [T / 2.6, 52], [T, 92], [58, 32]];
    k.box(104, 2, 50, C.water, 0, 0, 0).box(118, 9, 34, C.gold, 0, deck - 9, 0).box(118, 2, 22, C.chassis, 0, deck, 0);
    both(s => {
      k.box(18, deck, 40, C.dull, s * T, 0, 0).box(8, 7, 34, C.gold, s * T, 76, 0);
      both(z => k.box(8, 68, 8, C.gold, s * T, deck, z * 16));
    });
    both(z => sag.slice(1).forEach(([x, y], i) => k.bar(vec(...sag[i], z * 16), vec(x, y, z * 16), 5, C.gold)));
    for (const x of [-T / 2.6, 0, T / 2.6]) k.box(3, 52 - deck, 3, C.gold, x, deck, 16);
  },
  // a tower on three legs with a saucer near the top
  seattle: k => {
    for (const a of [0.5, 2.6, 4.71]) {
      const at = (r, y) => vec(Math.cos(a) * r, y, Math.sin(a) * r);
      k.bar(at(40, 0), at(11, 84), 8, C.white).bar(at(11, 84), at(22, 124), 7, C.white);
    }
    k.cyl(6, 7, 124, C.dull, 0, 0, 0, 6).cyl(46, 20, 13, C.white, 0, 120, 0, 14).cyl(50, 50, 6, C.gold, 0, 133, 0, 14);
    k.cyl(13, 44, 13, C.white, 0, 139, 0, 14).cyl(0.8, 4, 42, C.ink, 0, 152, 0, 5);
  },
  // no landmark, because the base is never modelled: three robots of different kinds that work as a team
  lab: k => {
    // one on tracks
    both(s => k.box(42, 14, 11, C.ink, -26, 0, 20 + s * 14));
    k.box(38, 15, 22, C.gold, -26, 9, 20).box(20, 15, 15, C.card, -26, 26, 18).box(13, 6, 3, C.ink, -26, 31, 26);
    // one on legs
    both(s => k.box(8, 26, 10, C.ink, 30 + s * 9, 0, 14));
    k.box(32, 32, 20, C.red, 30, 24, 14).box(24, 19, 18, C.card, 30, 59, 14).box(16, 7, 3, C.ink, 30, 65, 23);
    // one in the air
    k.box(3, 88, 3, C.dull, -14, 0, -28).box(26, 12, 26, C.card, -14, 88, -28);
    both(s => k.bar(vec(-14 - 27, 96, -28 - 27 * s), vec(-14 + 27, 96, -28 + 27 * s), 5, C.ink));
    both(x => both(z => k.cyl(15, 15, 3, C.water, -14 + x * 27, 101, -28 + z * 27, 6)));
  },
  // a shelf with parcels for the works with no address
  shelf: k => {
    k.box(108, 96, 6, C.chassis, 0, 0, -16);
    both(s => k.box(7, 100, 36, C.wood, s * 53, 0, 0));
    for (const y of [0, 46, 96]) k.box(112, 7, 38, C.wood, 0, y, 0);
    for (const [x, y, w, h, c] of [
      [-32, 7, 30, 28, C.card],
      [0, 7, 24, 20, C.red],
      [30, 7, 30, 32, C.card],
      [-28, 53, 34, 22, C.gold],
      [8, 53, 26, 34, C.card],
      [34, 53, 20, 18, C.red],
    ])
      k.box(w, h, 24, c, x, y, 2);
    for (const [x, y, h] of [[-32, 7, 28], [30, 7, 32], [8, 53, 34]]) k.box(5, h + 1, 26, C.red, x, y, 2);
  },
};
