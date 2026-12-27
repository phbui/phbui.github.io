// The arrows at the edge of the picture. Each one names a place that is off the screen, stands where the way to it leaves the picture and points along that way.
import { clamp } from '../core/math.js';

const GAP = 8, // between two of them, so a finger hits the right one
  STEP = 4; // pixels along the edge from one try to the next
const hit = (a, b, g) => a[0] < b[2] + g && b[0] < a[2] + g && a[1] < b[3] + g && b[1] < a[3] + g;

// a point on the edge of the box [left, top, right, bottom], s pixels clockwise from its upper left corner
function along([l, t, r, b], s) {
  const w = r - l,
    h = b - t,
    d = ((s % (2 * (w + h))) + 2 * (w + h)) % (2 * (w + h));
  if (d < w) return [l + d, t];
  if (d < w + h) return [r, t + d - w];
  if (d < 2 * w + h) return [r - (d - w - h), b];
  return [l, b - (d - 2 * w - h)];
}
// how far along the edge the way in the direction dx, dy leaves the box, from its middle
function leaves([l, t, r, b], dx, dy) {
  const w = r - l,
    h = b - t,
    k = Math.min(w / 2 / Math.abs(dx || 1e-9), h / 2 / Math.abs(dy || 1e-9)),
    x = clamp(w / 2 + dx * k, 0, w),
    y = clamp(h / 2 + dy * k, 0, h);
  if (y <= 0.01) return x;
  if (x >= w - 0.01) return w + y;
  return y >= h - 0.01 ? w + h + (w - x) : 2 * w + h + (h - y);
}

// marks: { dx, dy, w, h }, the way to each place and the size of its arrow. free: the box they may use
// hard: boxes they never touch. soft: boxes they leave alone while there is room elsewhere
// Gives the box of each, in the same order, or null for one that finds no room
export function edge(marks, free, hard, soft) {
  const taken = [],
    walled = (box, walls) => walls.some(q => hit(q, box, GAP / 2));
  const boxes = marks.map(({ dx, dy, w, h }) => {
    const track = [free[0] + w / 2, free[1] + h / 2, free[2] - w / 2, free[3] - h / 2];
    if (track[2] <= track[0] || track[3] <= track[1]) return null;
    const round = 2 * (track[2] - track[0] + track[3] - track[1]),
      from = leaves(track, dx, dy);
    for (const walls of [[...hard, ...soft], hard])
      for (let n = 0; n * STEP <= round; n++) {
        const [x, y] = along(track, from + (n % 2 ? 1 : -1) * Math.ceil(n / 2) * STEP),
          box = [x - w / 2, y - h / 2, x + w / 2, y + h / 2];
        if (taken.some(q => hit(q, box, GAP)) || walled(box, walls)) continue;
        taken.push(box);
        return box;
      }
    return null;
  });
  inOrder(marks, boxes, free, [...hard, ...soft], walled);
  return boxes;
}
// Arrows that share a side stand in the order of their directions: the most northern way at the top, the most western way on the left.
// They keep the gaps between them, and move on where a wall or another arrow is in the way. Without room for that they stay as they were
function inOrder(marks, boxes, free, walls, walled) {
  for (const side of [0, 1, 2, 3]) {
    const a = side % 2 ? 0 : 1, // the axis that runs along this side: 0 across, 1 down
      way = n => (a ? marks[n].dy / Math.abs(marks[n].dx || 1e-9) : marks[n].dx / Math.abs(marks[n].dy || 1e-9)),
      row = boxes.flatMap((b, n) => (b && Math.abs(b[side] - free[side]) < 1 ? [n] : [])).sort((p, q) => boxes[p][a] - boxes[q][a]);
    if (row.length < 2) continue;
    const others = boxes.filter((b, n) => b && !row.includes(n)),
      open = walls.filter(q => !row.some(n => hit(q, boxes[n], GAP / 2))), // one that an arrow had to cover already is no wall
      gaps = row.slice(1).map((n, i) => boxes[n][a] - boxes[row[i]][a + 2]),
      order = [...row].sort((p, q) => way(p) - way(q));
    const lay = from => {
      let at = from;
      const next = [];
      for (const [i, n] of order.entries()) {
        const { w, h } = marks[n],
          box = () => {
            const left = side === 0 ? free[0] : side === 2 ? free[2] - w : at,
              top = side === 1 ? free[1] : side === 3 ? free[3] - h : at;
            return [left, top, left + w, top + h];
          };
        while (at < free[a + 2] && (walled(box(), open) || others.some(q => hit(q, box(), GAP)))) at += STEP;
        next.push([n, box()]);
        at = box()[a + 2] + (gaps[i] ?? 0);
      }
      return at <= free[a + 2] + 0.5 && next;
    };
    for (const [n, box] of lay(boxes[row[0]][a]) || lay(free[a]) || []) boxes[n] = box;
  }
}
