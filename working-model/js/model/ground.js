// The bare table of a city: its wood, its ground and its water. It needs only the size of the city and its water, which is a small file, so it can lie there while the blocks are still on their way. A whole city stands on the same ground.
import { clamp } from '../core/math.js';
import { inParts } from '../core/parts.js';
import { baseMesh, deskMesh, waterMesh } from './blocks.js';
import { Level, boxOf, bulk } from './level.js';

const AFLOAT = 5; // seen from far away the water of a wide table lies this many metres higher, because the depth of a picture that far away is too coarse to keep it above the ground

export class Ground extends Level {
  constructor(city) {
    const { w, h } = city;
    super(city.id, w, h, w / 2, -h / 2);
    this.city = city;
  }
  // a table with nothing on it yet
  static async bare(city) {
    const g = new Ground(city);
    await inParts(g.#whole(await city.water()));
    return g;
  }
  *#whole(water) {
    this.lay();
    yield;
    this.flood(water);
  }
  get bare() {
    return true;
  }
  // the box a camera must fit to show the whole table
  get box() {
    return boxOf(this.W, this.H);
  }
  // which side faces the visitor. Some tables turn on an upright screen
  side(upright) {
    return this.city.turnOnPhone && upright ? Math.PI / 2 : 0;
  }
  arrange(upright) {
    this.baseH = this.side(upright);
    return false;
  }
  get scale() {
    return bulk(this.W);
  }
  lay(layers = []) {
    const { W, H, cx, cz, scale: s } = this;
    this.root.add(baseMesh(W, H, layers), deskMesh(cx, -193 * s, cz, s));
  }
  flood(water) {
    const sea = waterMesh(water);
    if (sea) this.root.add((this.sea = sea));
  }
  // how far away the camera is, from 0 at 2.5 km across the picture to 1 over the whole table, in steps
  far(w) {
    return Math.round(clamp(Math.log(w / 2500) / Math.log((this.W * 0.6) / 2500), 0, 1) * 24) / 24;
  }
  float(u) {
    if (this.sea) this.sea.position.y = u * AFLOAT * this.scale;
  }
  near(rig) {
    if (this.scale > 1) this.float(this.far(rig.w));
  }
}
