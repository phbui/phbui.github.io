// How tall a block is drawn. One rule for every pass, every city and every screen, from the ground width of the picture alone.
// A house is 8 m tall. In a picture 5 km wide that is less than one dot, and the city would read as paving. So a block of 8 m never gets lower than LOW of the width of the picture, and every other block grows by the same metres, so the order of the heights stays.
// Close up this adds nothing and all heights are true.
export const LOW = 0.0072,
  HOUSE = 8; // metres
const STEPS = 12; // the width counts in steps, so many for each doubling. One step changes a wall by less than a dot

// w: metres across the picture. stretch: how many times taller a very wide table draws its blocks. Gives what the blocks' group is scaled by, and the metres on top of that
export function stature(w, stretch) {
  const wide = 2 ** (Math.round(Math.log2(w) * STEPS) / STEPS);
  return { stretch, lift: Math.max(0, wide * LOW - HOUSE * stretch) };
}
// how much higher than its true place the roof at height y is drawn
export const raised = ({ stretch, lift }, y) => y * (stretch - 1) + lift;
