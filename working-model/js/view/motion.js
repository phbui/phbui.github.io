// The curve of the short moves: a press of a button, a turn, the way back from an edge and the drone. The style sheet uses the same one for its panels.
// A flight to a thing uses ease of math.js, and a trip between two levels uses the two curves at the top of travel.js.
import { bezier } from '../core/math.js';
import { EASE } from '../data/tokens.js';
export const move = bezier(...EASE.move);
