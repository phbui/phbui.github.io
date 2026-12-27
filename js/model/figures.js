// What stands on the world map: one figure for every town, a landmark on a round foot, like a playing piece.
// A figure is built once at a fixed width and then scaled, so it keeps its size on the screen while the map zooms.
import * as T from 'three';
import { mix } from '../core/math.js';
import { C, Kit, vec } from './kit.js';
import { LANDMARKS, PLAIN } from './landmarks.js';

const R = 60, // the foot, in units of its own
  THICK = 12,
  DEEP = 16, // and how far it reaches down through the land, or it would float beside a coast
  LEAN = 0.45, // a landmark leans away from the viewer, who looks down on the map, so its front can be read
  SHALLOW = 0.6, // and is this much less deep than wide, or its roofs would hide its front
  LIFT = 0.2, // how far it rises under a pointer and before a flight, as a share of its foot
  SPAN = 3; // a flight into a city ends where the whole city would be this many times as wide as the foot

export class Figure {
  constructor(town, at) {
    Object.assign(this, { town, id: town.id, at, up: 0, root: new T.Group() });
    const k = new Kit();
    (LANDMARKS[town.id] ?? PLAIN)(k);
    this.high = k.high;
    k.cyl(R - 4, R, THICK + DEEP, C.chassis, 0, -THICK - DEEP, 0, 20).lean(LEAN, SHALLOW);
    const m = k.mesh();
    m.receiveShadow = false; // it changes its size with the zoom, and would stand in its own old shadow until the next one is drawn
    this.root.add(m);
    this.piece = { id: town.id, label: town.plate, count: town.count, pos: vec(0, 0, 0), foot: vec(0, 0, 0), half: [0, 0], tall: [0, 0] };
  }
  // puts it down at x, z on ground of height y. wide: its foot in map units. el: the slant of the camera
  place(x, y, z, wide, el) {
    const s = (this.s = wide / R / 2),
      r = R * s,
      { piece: p } = this,
      top = y + THICK * s;
    Object.assign(this, { x, z, y: top });
    this.root.scale.setScalar(s);
    this.lift(this.up);
    p.pos.set(x, top, z);
    p.foot.set(x, y, z + r * SHALLOW);
    p.half[0] = r;
    p.half[1] = r * SHALLOW;
    // the box a tap is measured with ends at the tip of the landmark as the camera sees it
    p.tall[0] = y - top;
    p.tall[1] = Math.max(0, this.high * s * (1 + LEAN * Math.tan(el)) - r * SHALLOW * Math.tan(el));
  }
  // u: 0 on the map, 1 all the way up
  lift(u) {
    this.up = u;
    this.root.position.set(this.x, this.y + R * 2 * this.s * LIFT * u, this.z);
  }
  // a part of the way to where it should be
  ease(to, u) {
    this.lift(mix(this.up, to, u));
  }
  // a camera pose in a city's own metres, seen from the world. It looks a little south of the figure, because the name of the city lies over the middle of the picture
  pose(p, { w, h }) {
    const k = (SPAN * R * 2 * this.s) / w;
    return { ...p, x: this.x + (p.x - w / 2) * k, z: this.z + (p.z + h / 2) * k + R * 2 * this.s, w: p.w * k, ty: this.y + (this.high * this.s) / 2 };
  }
}
