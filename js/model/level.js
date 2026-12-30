// A level is one table the visitor can look at: the world, or one city. The view draws a level and never asks which one it is.
// A piece is anything on a level that takes a tap: { id, pos, half, label, count, closeW }.
import * as T from 'three';
import { clamp } from '../core/math.js';
import { SHARED } from './materials.js';
import { RISE } from './rise.js';

export const MARGIN = 80;
// how many times bigger the wood, the letters and the shelves of a very wide table are. Up to 6 km they keep their size
export const bulk = w => Math.max(1, w / 6000);
const edges = (w, h, m) =>
  [-m, w + m].flatMap(x => [m, -h - m].flatMap(z => [0, -190 * bulk(w)].map(y => new T.Vector3(x, y, z))));
// the box a camera must fit to show a whole table of w by h metres. The world uses it to aim at a city that is not loaded yet
export const boxOf = (w, h) => ({
  cx: w / 2,
  cz: -h / 2,
  els: [44, 47, 50, 53, 56],
  points: edges(w, h, MARGIN * bulk(w)),
});

export class Level {
  constructor(id, W, H, cx, cz) {
    Object.assign(this, { id, W, H, cx, cz });
    this.root = new T.Group();
    this.pieces = [];
    this.systems = [];
    this.baseH = 0;
    this.sun = 1;
    this.start = null;
    this.brief = false; // its plates have room for a name and nothing more
  }
  // how many times bigger than a usual table it is. The view takes its distances from it
  get scale() {
    return 1;
  }
  get reach() {
    return Math.max(900, Math.hypot(this.W, this.H) * 0.5206) + (this.H < 2000 ? 220 : 0);
  } // how far the lamp's shadow must cover
  arrange() {
    return false;
  } // called when the shape of the screen changes. true: the pieces are new
  shown() {
    this.fall(0);
  }
  update() {}
  near() {} // the camera, once per picture, and whether it is on a flight
  expect() {} // where a flight will end, so what is needed there can be fetched. pending: it is not all there yet
  get pending() {
    return false;
  }
  // the blocks go flat before the camera leaves. u goes from 0 to 1
  fall(u) {
    RISE.uUp.value = 1 - u;
  }
  // its blocks are still coming up, and that takes every picture
  get rising() {
    return false;
  }
  // a toy moves in the picture
  get lively() {
    return false;
  }
  // only the ground is there
  get bare() {
    return false;
  }
  settled() {} // the first view is known: the camera, its pose, and how many pixels of its height are free
  // the view sets this. A level calls it when it changes by itself: new meshes that need the look, or null, and how long the shadow may wait
  wake() {}
  get loading() {
    return false;
  }
  lite() {}
  shadow() {}
  scene() {} // a scene fills the picture, or no more. Asked once per picture
  // true when this point of the screen lies on the name of the table
  sign() {
    return false;
  }
  // a pointer rests on a piece, or on none. u goes from 0 to 1
  point() {}
  // how a level behaves, so nothing that draws it has to ask which one it is
  get turns() {
    return true;
  } // it can be turned by quarters
  get steady() {
    return false;
  } // its things keep their size on the screen, and their plates lie under their front edge
  get closeEl() {
    return 35;
  } // how the camera slants in a close view, in degrees
  least() {
    return 120;
  } // the closest view, in units across the screen
  // the part a first visit opens on, as a box for the camera, or null for all of it
  get opening() {
    return null;
  }
  // where the middle of a view may lie: a middle, and how far from it to each side. A table that is all in view has no room to move. insets: the pixels covered at the top and the foot of the picture
  range(rig) {
    const k = 1 - clamp(rig.w / rig.homeW, 0, 1) ** 1.4;
    return { x: this.cx, z: this.cz, hx: (this.W / 2) * k, hz: (this.H / 2) * k };
  }
  // the middle of what the shadows cover when they cover all of it
  heart() {
    return { x: this.cx, z: this.cz };
  }
  // the thing a zoom with the buttons goes to: { id, x, z }, or null
  aim() {
    return null;
  }
  // true where a ray meets water before land. Buildings do not count
  wet(ray) {
    const list = [];
    this.root.traverse(o => ['water', 'base', 'desk'].includes(o.userData.kind) && list.push(o));
    return ray.intersectObjects(list, false)[0]?.object.userData.kind === 'water';
  }
  // a thing that moves, by the id of the piece it belongs to
  system(id) {
    return this.piece(id)?.system;
  }
  // the piece that holds a work: its own stand first, then the pin, the shelf or the disc
  pieceFor(id) {
    return this.piece(id) ?? this.pieces.find(p => !p.folds && !p.alias && p.works?.includes(id));
  }
  // how many metres lower a piece will stand once the picture is w metres wide. A camera that flies there aims at that height
  sinks() {
    return 0;
  }
  piece(id) {
    return this.pieces.find(p => p.id === id);
  }
  // pins of one school share a plate while they are folded. Then the pins are out of reach, and else the shared plate is
  hidden(p) {
    return p.folds ? !p.folded : !!p.school && this.pieces.some(g => g.id === p.school && g.folded);
  }
  // frees every buffer, texture and material this level made. Shared materials stay
  free(root, painter) {
    root.traverse(o => {
      if (!o.isMesh) return;
      o.geometry.dispose();
      if (o.isInstancedMesh) o.dispose();
      const m = o.userData.plain ?? o.material;
      if (SHARED.has(m)) return;
      painter.forget(m);
      m.map?.dispose();
      m.dispose();
    });
    root.removeFromParent();
    root.clear();
  }
  dispose(painter) {
    this.free(this.root, painter);
    this.pieces = [];
    this.systems = [];
  }
}
