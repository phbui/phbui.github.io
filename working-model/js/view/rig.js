import * as T from 'three';
import { RAD, clamp, mix } from '../core/math.js';

// Where the camera is: the point it looks at, how many metres the screen shows there, and which way it faces.
export class CameraRig {
  constructor() {
    this.cam = new T.PerspectiveCamera(28, 1, 200, 40000);
    this.x = this.z = 0;
    this.w = 4000;
    this.h = 0;
    this.ty = 0;
    this.sc = 0;
    this.oy = 0;
    this.homeW = 4000;
    this.homeEl = 50;
    this.tilt = null;
    this.closeW = 320;
    this.closeEl = 35;
    this.left = 0;
    this.under = true; // the part under the column is in view
    this.ray = new T.Raycaster();
    this.v = new T.Vector2();
    this.f = new T.Vector3();
    this.eye = new T.Vector3();
    this.r = new T.Vector3();
  }
  // tilt: a fixed angle while the camera is between two levels
  el(w = this.w) {
    if (this.tilt !== null) return this.tilt;
    const a = Math.log(this.closeW),
      t = (Math.log(w) - a) / (Math.log(this.homeW) - a);
    return t >= 0 ? mix(this.closeEl, this.homeEl, clamp(t, 0, 1)) : this.closeEl - 7 * clamp(-t * 2, 0, 1);
  }
  // left: the canvas goes on for so many pixels to the left of the picture, under the column. Every point is still counted from the picture
  size(w, h, left = 0) {
    this.pw = w;
    this.ph = h;
    this.left = left;
  }
  // how wide the canvas is
  get cw() {
    return this.pw + this.left;
  }
  apply() {
    const { cam, pw, ph } = this,
      el = (this.slant = mix(this.el(), 14, this.sc) * RAD), // how far from above it looks
      fov = mix(28, 24, this.sc);
    cam.fov = fov;
    cam.aspect = pw / ph;
    const d = this.w / 2 / (Math.tan((fov * RAD) / 2) * cam.aspect);
    this.f.set(Math.sin(this.h), 0, -Math.cos(this.h));
    this.r.set(Math.cos(this.h), 0, Math.sin(this.h));
    this.d = d;
    cam.position.set(this.x, this.ty, this.z).addScaledVector(this.f, -Math.cos(el) * d);
    cam.position.y += Math.sin(el) * d;
    cam.near = Math.max(4, d * 0.18);
    cam.far = d * 1.6 + 26000;
    cam.lookAt(this.x, this.ty, this.z);
    cam.setViewOffset(pw, ph, -this.left, this.oy, this.cw, ph);
    cam.updateMatrixWorld();
  }
  // does something as if the camera stood elsewhere, and puts it back
  trial(act) {
    const { x, z, w, h, oy, sc, ty, homeW, homeEl, tilt } = this,
      got = act();
    Object.assign(this, { x, z, w, h, oy, sc, ty, homeW, homeEl, tilt });
    return got;
  }
  // the middle of the picture, and how far it reaches from there, in metres
  get spot() {
    return { x: this.x, z: this.z, reach: this.reachOf(this.w) };
  }
  // how far a picture this wide reaches from its middle to a corner
  reachOf(w) {
    return (w / 2) * Math.hypot(1, this.ph / this.pw);
  }
  // how far a point lies in front of the camera
  depth(p) {
    const { cam } = this;
    this.q ??= new T.Vector3();
    return this.q.copy(p).sub(cam.position).dot(cam.getWorldDirection(this.eye));
  }
  // true when nothing within r of a point is in the picture
  misses(p, r) {
    const { pw, ph } = this,
      far = this.depth(p);
    if (far < r) return far < -r;
    const { x, y } = this.project(p),
      s = (r * pw * this.d) / this.w / far;
    return x < -s - (this.under ? this.left : 0) || x > pw + s || y < -s || y > ph + s;
  }
  // the point behind a pixel that is as far away as the middle of the picture
  at(px, py, out) {
    const { cam } = this;
    out
      .set(((px + this.left) / this.cw) * 2 - 1, 1 - (py / this.ph) * 2, 0.5)
      .unproject(cam)
      .sub(cam.position);
    return out.multiplyScalar(this.d / out.dot(cam.getWorldDirection(this.eye))).add(cam.position);
  }
  ground(px, py, y = 0) {
    this.v.set(((px + this.left) / this.cw) * 2 - 1, 1 - (py / this.ph) * 2);
    this.ray.setFromCamera(this.v, this.cam);
    const { origin: o, direction: d } = this.ray.ray;
    if (d.y > -0.02) return null;
    const t = (y - o.y) / d.y;
    return { x: o.x + d.x * t, z: o.z + d.z * t };
  }
  // the box around the ground in the picture, or null when the picture reaches the horizon
  get floor() {
    const from = this.under ? -this.left : 0,
      at = [from, this.pw].flatMap(x => [0, this.ph].map(y => this.ground(x, y)));
    if (at.includes(null)) return null;
    const [x, z] = ['x', 'z'].map(k => at.map(p => p[k]));
    return { x: [Math.min(...x), Math.max(...x)], z: [Math.min(...z), Math.max(...z)] };
  }
  project(p, out = {}) {
    this.q ??= new T.Vector3();
    this.q.copy(p).project(this.cam);
    out.x = ((this.q.x + 1) / 2) * this.cw - this.left;
    out.y = ((1 - this.q.y) / 2) * this.ph;
    out.behind = this.q.z > 1;
    return out;
  }
}
