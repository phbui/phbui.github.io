// Figures keep their size on the screen while the map under them grows and shrinks, so near towns would stand in each other. This moves them apart round their true points, by no more than they need.
// A figure with room stands exactly on its point, and a zoom in gives them all room.
const ROUNDS = 60;

// items: { x, y, weight }, points on the screen in pixels. room: how far apart two figures must stand, across and down. A heavy one moves less
export function fan(items, [w, h]) {
  const at = items.map(({ x, y }) => [x, y]);
  for (let n = 0; n < ROUNDS; n++) {
    let moved = false;
    for (let i = 0; i < at.length; i++)
      for (let j = i + 1; j < at.length; j++) {
        const dx = (at[j][0] - at[i][0]) / w || 1e-6,
          dy = (at[j][1] - at[i][1]) / h,
          d = Math.hypot(dx, dy);
        if (d > 0.999) continue;
        const push = (1 - d) / d,
          share = items[j].weight / (items[i].weight + items[j].weight);
        at[i][0] -= dx * w * push * share;
        at[i][1] -= dy * h * push * share;
        at[j][0] += dx * w * push * (1 - share);
        at[j][1] += dy * h * push * (1 - share);
        moved = true;
      }
    if (!moved) break;
  }
  return at;
}
