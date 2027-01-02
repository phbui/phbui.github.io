// How blocks come up. Each one lies flat on the ground, pops up, overshoots a little and settles. The vertex shader does all of it from one clock and one number per block, so nothing is built again and no script runs for a block.
// The clock counts drawings. aStart is the drawing in which a block starts. A minus means that it goes flat from that drawing on, and 0 that it has always stood there.
import { clamp } from '../core/math.js';

export const JUMP = 0.006; // how high a block jumps on its way up, as a share of the reach of the picture
export const POP = 6, // drawings that a block takes to come up
  SINK = 4, // and to go flat
  STRAY = 1.5, // neighbours start up to so many drawings apart
  FLAT = 1.2; // a flat block is a sheet of card this many metres thick
const OVER = 1.7, // how far it overshoots. 1.7 is a tenth of its height
  TILL = 1.25; // the edge of a wave waits so many times as long as its reach, and what is farther away waits no longer

// uUp: 1 when the blocks stand, and 0 when the whole city has gone flat. uJump: metres that every block jumps on its way up. uLift: metres that every block is drawn taller, see stature.js. The city level sets the last two for every picture
export const RISE = { uClock: { value: 100 }, uUp: { value: 1 }, uJump: { value: 0 }, uLift: { value: 0 } };
// it needs the attribute aEdge as well. The colour pass and the shadow pass both use this, so a shadow always fits its block
export const RISE_HEAD = 'attribute float aStart; uniform float uClock, uUp, uJump, uLift;\n';
export const RISE_BODY = `{ float foot = (aEdge.w > 0. ? aEdge.z : -aEdge.w) / 8., tall = max(abs(aEdge.w) / 8., .01), x = clamp((uClock - abs(aStart)) / (aStart < 0. ? ${SINK}. : ${POP}.), 0., 1.), t = x - 1.;
float k = aStart < 0. ? 1. - x * x : 1. + t * t * (${(OVER + 1).toFixed(2)} * t + ${OVER.toFixed(2)}); float full = tall + uLift; transformed.y += foot / tall * (max(k * uUp * full, min(full, ${FLAT})) + (aStart < 0. ? 0. : uJump * 4. * x * (1. - x))) - foot; }\n`;

// the same curve for the few things that are not blocks. x goes from 0 to 1
export const pop = x => {
  const t = clamp(x, 0, 1) - 1;
  return 1 + t * t * ((OVER + 1) * t + OVER);
};

// A ring that runs outward from a spot { x, z, reach }. It starts in drawing `from` and crosses the reach in `long` drawings
export class Wave {
  constructor({ x, z, reach }, from, long) {
    Object.assign(this, { x, z, reach, from, long });
  }
  // the drawing in which it gets to a point
  at(x, z) {
    return this.from + Math.min(TILL, Math.hypot(x - this.x, z - this.z) / this.reach) * this.long;
  }
  // the last block starts, and stands
  get last() {
    return this.from + TILL * this.long + STRAY;
  }
  get end() {
    return this.last + POP;
  }
}
