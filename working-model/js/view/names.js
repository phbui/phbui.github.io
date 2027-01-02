// Where the name plates of the world stand: under their figure when there is room, and beside or above it when a neighbour needs that spot.
import { dice } from '../core/math.js';

const GAP = 3, // pixels
  SWEEPS = 4,
  LUCK = 24, // more orders to try, when none of the plain ones finds room for all
  HIT = 1e3, // what a plate on another thing costs, and more for every square pixel
  OUT = 1e4, // and one that leaves the picture
  MOVED = 6; // one that changes sides
// the sides, the best first: how far the plate is from the middle of the figure, in halves of both sizes, and what the side costs
const SIDES = [
  [0, 1, 0],
  [1, 0.5, 8],
  [-1, 0.5, 8],
  [1, 0, 9],
  [-1, 0, 9],
  [0, -1, 12],
  [1, 1, 14],
  [-1, 1, 14],
  [1, -0.5, 12],
  [-1, -0.5, 12],
  [1, -0.9, 15],
  [-1, -0.9, 15],
  [0.5, 1, 5],
  [-0.5, 1, 5],
  [0.5, -1, 16],
  [-0.5, -1, 16],
];
const over = (a, b, g = 0) =>
  Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0]) + g) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]) + g);

function spot({ box: [l, t, r, b], w, h }, [sx, sy], free) {
  // beside a figure the plate clears its side, and under or above it the plate clears its foot or its tip
  const beside = Math.abs(sx) === 1 && Math.abs(sy) < 1,
    x = (l + r) / 2 + sx * ((r - l) / 2 + (beside ? w / 2 + GAP : w / 2 - (r - l) / 2)),
    y = (t + b) / 2 + sy * (beside ? h / 2 : (b - t + h) / 2 + GAP),
    left = Math.max(free[0], Math.min(free[2] - w, x - w / 2));
  return [left, y - h / 2, left + w, y + h / 2];
}

// items: { box, w, h, side, fresh }, the box of a figure, the size of its plate, the side it had and whether the zoom has changed since. free: the box the plates may use. walls: boxes they keep off
// Gives the side and the box of each
export function names(items, free, walls) {
  const hit = (p, q) => {
    const a = over(p, q, GAP - 1);
    return a ? HIT + a : 0;
  };
  // a side of a plate, and what it costs whichever sides the others take. Many orders ask for the same one, so it is worked out once
  const known = items.map(() => []),
    alone = (n, side) => {
      if (known[n][side]) return known[n][side];
      const box = spot(items[n], SIDES[side], free);
      let cost = SIDES[side][2] + (side === items[n].side ? 0 : MOVED);
      if (box[1] < free[1] || box[3] > free[3]) cost += OUT;
      for (const q of walls) cost += hit(box, q);
      for (const o of items) cost += hit(box, o.box);
      return (known[n][side] = { side, box, cost });
    };
  // and with the plates that stand already. No more is worked out than it takes to pass `most`
  const cost = (n, side, got, most = Infinity) => {
    const { box, cost: c } = alone(n, side);
    let sum = c;
    for (let i = 0; i < items.length && sum < most; i++) if (i !== n && got[i]) sum += hit(box, got[i].box);
    return sum;
  };
  // names that still have room stay where they are, so a drag does not make them jump
  if (items.every(i => i.side !== undefined && !i.fresh)) {
    const kept = items.map((i, n) => alone(n, i.side));
    if (kept.every((k, n) => cost(n, k.side, kept) < HIT)) return kept;
  }
  let best = null;
  const by = f => items.map((_, n) => n).sort((a, b) => f(items[a]) - f(items[b]));
  const rnd = dice(3),
    orders = [by(i => i.box[0]), by(i => -i.box[0]), by(i => i.box[1]), by(i => -i.box[1])];
  for (let o = 0; o < orders.length + LUCK; o++) {
    if (o >= orders.length && best?.sum < HIT) break;
    const order = orders[o] ?? by(rnd);
    const got = [];
    for (let s = 0; s < SWEEPS; s++)
      for (const n of order) {
        let least = Infinity;
        for (let side = 0; side < SIDES.length; side++) {
          const c = cost(n, side, got, least);
          if (c < least) [least, got[n]] = [c, alone(n, side)];
        }
      }
    const sum = got.reduce((a, _, n) => a + cost(n, got[n].side, got), 0);
    if (!best || sum < best.sum) best = { sum, got };
  }
  return best?.got ?? [];
}
