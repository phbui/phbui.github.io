// The things in a city that hold works. Each one takes a tap, and most carry a toy.
import * as T from 'three';
import { RAD } from '../core/math.js';
import { C, Kit, vec } from './kit.js';
import { bulk } from './level.js';
import { TOP } from './toys/toy.js';
import { TOYS } from './toys/index.js';

export const FLOOR = { w: 240, d: 160 }, // a stand, in metres
  ROOM = 250; // nothing of a toy is farther than this from the middle of its floor
const upper = s => s.toUpperCase();
const ids = works => works.map(w => w.id);

// A red ball-headed pin on the roof of a known building, or on the campus.
export class Pin {
  pin = true;
  rank = 3; // the names of real buildings go before the ones that say "somewhere in"
  close = 1.8;
  half = [16, 16];
  // place.stem: the length of a pin that has to look over taller neighbours
  constructor(place) {
    this.stem = place.stem ?? 66;
    Object.assign(this, { id: place.id, place, works: ids(place.works), label: place.plate, count: place.count, foot: place.y });
    this.pos = vec(place.e, place.y + this.stem + 10, -place.n);
  }
  build(k) {
    const { x, z } = this.pos;
    this.from = k.p.length / 3;
    k.cyl(2.2, 2.2, this.stem, C.ink, x, this.foot, z, 6).ball(13, C.red, x, this.foot + this.stem + 8, z);
    this.to = k.p.length / 3;
    this.up = 0;
  }
  // the roof under it is drawn so many metres higher than it is. The ball goes up with it, and the stem gets longer, so its foot stays inside the building. at: the corners of the mesh it was built into
  raise(up, at) {
    for (let i = this.from; i < this.to; i++) if (at.getY(i) > this.foot + 1) at.setY(i, at.getY(i) + up - this.up);
    this.pos.y += up - this.up;
    this.up = up;
  }
}

// Anything with a floor that holds a toy. Its front faces the first view.
class Home {
  half = [FLOOR.w / 2, FLOOR.d / 2];
  close = 1;
  count = '';
  group = new T.Group();
  kit = new Kit();
  constructor({ id, label, works, heading, letters }) {
    Object.assign(this, { id, label, works: ids(works), heading, letters });
  }
  // makes the whole thing bigger, for a very wide table
  grow(s) {
    this.group.scale.setScalar(s);
    this.half = this.half.map(v => v * s);
    this.close *= s;
  }
  // every engraved word it will need. The letters are drawn before anything is built
  static words({ label, toy }) {
    return [upper(label), ...TOYS[toy].words];
  }
  stand(x, y, z) {
    this.group.position.set(x, y, z);
    this.group.rotation.y = -this.heading;
    this.group.updateMatrixWorld();
    this.pos = vec(x, y + TOP * this.group.scale.y, z);
  }
  board() {
    this.kit.box(FLOOR.w, 18, FLOOR.d, C.wood, 0, 1, 0).box(212, 6, 132, C.ground, 0, 16, 0);
    // its name on the front and the back
    for (const s of [1, -1]) {
      const p = this.letters.plate(upper(this.label), 13, 200);
      p.position.set(0, 10, s * (FLOOR.d / 2 + 0.4));
      if (s < 0) p.rotation.y = Math.PI;
      this.group.add(p);
    }
  }
  // the toy on the floor, then one mesh for everything that stands still
  fill(toy) {
    this.toy = this.system = new TOYS[toy](this);
    this.group.add(this.kit.mesh());
    this.kit = null;
  }
  // where a scene's camera looks: near the front of the floor
  get scene() {
    const p = vec(8, 0, 38).applyMatrix4(this.group.matrix);
    p.y += TOP - 9;
    return p;
  }
  // shapes outside its own floor: a thread, an arrow
  build() {}
}

// A board on four thin posts above the roofs, tied to its pin by a red thread.
export class Stand extends Home {
  rank = 3;
  tied = true;
  constructor(o) {
    super(o);
    const { e, n, y, foot } = o.spot;
    this.stand(e, y, -n);
    this.board();
    // the posts go on inside the wood of the table, so they still reach the ground when the stand goes up
    const deep = 150 * bulk(o.w);
    for (const x of [-112, 112]) for (const z of [-72, 72]) this.kit.cyl(2, 2, y - foot + deep + 26, C.ink, x, foot - deep - y, z, 6);
    this.y = y;
    this.tie = [o.pin.pos, vec(e, y - 2, -n)];
    this.fill(o.toy);
  }
  // the roofs under it are drawn so many metres higher than they are
  raise(up) {
    const { x, z } = this.group.position;
    this.stand(x, this.y + up, z);
    this.tie[1].y = this.y + up - 2;
  }
  build(k) {
    const [a, b] = this.tie,
      d = b.clone().sub(a),
      l = Math.hypot(d.x, d.z) || 1;
    k.bar(a, b.clone().sub(vec((d.x / l) * 70, 0, (d.z / l) * 70)), 3, C.red);
  }
}

// A shelf on the front edge, for works that name a city and no building.
export class EdgeShelf extends Home {
  rank = 1;
  constructor(o) {
    super(o);
    const s = bulk(o.w);
    this.grow(s);
    this.margin = 85 * s;
    this.count = o.place.count;
    if (o.heading) this.stand(-162 * s, -24 * s, -o.h * 0.2);
    else this.stand(o.w * 0.8, -24 * s, 162 * s);
    this.board();
    for (const x of [-90, 90]) this.kit.box(10, 60, 100, C.wood, x, -58, -28);
    this.fill(o.toy);
  }
}

// A wooden disc past the table's edge, on the true bearing, for a place outside the window.
export class Disc extends Home {
  rank = 3;
  close = 2.4;
  margin = 230; // the arrow counts too, and the drone that waits beside it
  open = true; // its plate stands clear of it
  half = [74, 54];
  constructor(o) {
    super(o);
    this.disc = o.place.disc;
    this.group.scale.setScalar(0.6);
    this.stand(this.disc.e, -TOP * 0.6 + 2, -this.disc.n);
    // the camera looks between the disc and the table, so the city stays in the picture
    this.aim = this.pos.clone().add(vec(o.w / 2 - this.pos.x, 0, -o.h / 2 - this.pos.z).setLength(210));
    this.kit.box(150, 30, 3, C.card, 0, TOP + 2, 98);
    const sign = o.letters.plate(Disc.sign(this.disc), 19, 138);
    sign.position.set(0, TOP + 17, 100);
    this.group.add(sign);
    this.fill(o.toy);
  }
  static sign = ({ km }) => `${km} KM THAT WAY`;
  static words(o) {
    return [Disc.sign(o.place.disc), ...super.words(o)];
  }
  build(k) {
    const { e, n, bearing } = this.disc,
      a = bearing * RAD,
      d = vec(Math.sin(a), 0, -Math.cos(a)),
      from = vec(e, 9, -n).addScaledVector(d, 78),
      tip = from.clone().addScaledVector(d, 62),
      side = vec(-d.z, 0, d.x);
    k.cyl(92, 92, 192, C.wood, e, -192, -n, 40).bar(from, tip, 6, C.red);
    for (const q of [-1, 1])
      k.bar(
        tip,
        tip
          .clone()
          .addScaledVector(d, -22)
          .addScaledVector(side, 17 * q),
        6,
        C.red,
      );
  }
}
