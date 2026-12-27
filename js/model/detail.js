// The one rule for detail. Which grade a tile gets depends on the ground width of the picture, on how far the tile lies from the middle of it, and on one quality step. The shape of the screen plays no part, so a phone and a desktop that look at the same ground get the same blocks there.
// 1. A grade is open while the picture is narrower than its width in WIDE. A grade that is open closes only at LEAVE times that width, so it never flickers.
// 2. The triangles go to the tiles of one frame that holds what a phone and a desktop see, on every screen. First every tile gets strips, from the middle outward. Then the ones nearest the middle get houses for up to MOST of what is left, and the next ones get rows. Where nothing is left the masses of the board stay.
// A tile outside that frame that this screen still sees gets what is left after all that.
// 3. A tile that has a grade counts as STAY times as far away, so it keeps it while the camera moves a little.
// 4. The slow step of the ladder halves the triangles. It takes away no block.
export const GRADES = ['houses', 'rows', 'strips'], // the finest first. tiles.json names them in the same order
  MASSES = 3, // the merged blocks of the board, which are always there
  SIDE = 1000, // metres, the same number as in pipeline/metro.py
  WIDE = [2200, 4000, 6500], // metres across the picture
  LEAVE = 1.15,
  OUT = SIDE / 2 + 150; // from the middle of a tile, because its block groups may stand out of the square
const STAY = 0.85,
  MOST = 0.75,
  FRAME = { back: 1.4, ahead: 2.6, side: a => Math.min(0.8, Math.max(0.4, 0.5 + a / 4)) }; // what a tall phone and a wide screen together see from the middle of the picture, in widths of it. side: how far to each side, for a place so far ahead

// the finest grade that is open at this width. was: the one that was open before
export function open(w, was = MASSES) {
  let g = was;
  while (g > 0 && w <= WIDE[g - 1]) g--;
  while (g < MASSES && w > WIDE[g] * LEAVE) g++;
  return g;
}

// list: { x, z, size, seen, held } for every tile. size: the triangles of its grades, and of its masses as the last one. A 0 is a grade it does not have. held: the grade it was given last. spot: { x, z, w, r, f }, with the camera's right and forward. Gives a grade for every tile
export function choose(list, spot, gate, room) {
  const { x, z, w, r, f } = spot,
    goals = list.map(() => MASSES),
    near = [];
  let left = room; // the masses of a tile outside the frame do not count, or the shape of the screen would play a part
  list.forEach((t, i) => {
    const dx = t.x - x,
      dz = t.z - z,
      side = Math.abs(dx * r.x + dz * r.z),
      ahead = dx * f.x + dz * f.z;
    const out = side > w * FRAME.side(ahead / w) + OUT || ahead < -w * FRAME.back - OUT || ahead > w * FRAME.ahead + OUT;
    if (out && !t.seen) return;
    near.push({ t, i, out, gap: Math.hypot(Math.max(0, Math.abs(dx) - SIDE / 2), Math.max(0, Math.abs(dz) - SIDE / 2)) + Math.hypot(dx, dz) / 1000 });
    if (!out) left -= t.size[MASSES];
  });
  const give = (g, share, late) => {
    let most = left * share;
    const far = n => n.gap * (n.t.held <= g ? STAY : 1);
    for (const { t, i } of near.filter(n => n.out === late).sort((a, b) => far(a) - far(b))) {
      const more = t.size[g] - t.size[goals[i]];
      if (!t.size[g] || goals[i] < g || more > most) continue;
      goals[i] = g;
      most -= more;
      left -= more;
    }
  };
  for (const late of [false, true]) {
    if (gate <= 2) give(2, 1, late);
    if (gate <= 0) give(0, MOST, late);
    if (gate <= 1) give(1, 1, late);
  }
  return goals;
}
