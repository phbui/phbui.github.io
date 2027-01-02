// The big piece of the city the visitor is in. It comes from the map, stands in a corner of the picture while the visitor is in the city, and goes back to its place on the map.
// It is the same figure as on the map, drawn in front of everything. Its place is in pixels, so it stays where it is while the camera moves. The button over it is #badge in the page.
import * as T from 'three';
import { RAD, clamp, mix } from '../core/math.js';
import { Figure } from '../model/figures.js';
import { move } from './motion.js';

const SEEN = 63 * RAD, // the slant from which a figure is made to be seen
  LEANS = 22 * RAD, // and how far the badge leans to be seen like that
  FRONT = [0, 0.01], // the depth it is drawn at, in front of everything
  WHOLE = [0, 1],
  X = new T.Vector3(1, 0, 0);

export class Badge {
  u = 0; // 0 where it came from, 1 in its corner
  box = null; // its corner, as left, top, right and bottom in pixels
  constructor(view) {
    this.view = view;
    this.p = new T.Vector3();
    this.q = new T.Quaternion();
  }
  get shown() {
    return !!this.figure?.root.visible;
  }
  show(on) {
    if (this.figure) this.figure.root.visible = on;
  }
  // where the page keeps room for it
  measure() {
    this.box = this.view.corner?.() ?? this.box; // on the way back the page has closed the corner already
  }
  // makes its figure, which nobody sees yet
  hold(town) {
    this.measure();
    if (this.figure?.town === town) return;
    this.drop();
    const { root } = (this.figure = new Figure(town, [0, 0])),
      [m] = root.children;
    m.geometry.computeBoundingBox();
    this.size = m.geometry.boundingBox;
    Object.assign(m, {
      castShadow: false,
      frustumCulled: false,
      renderOrder: 2,
      onBeforeRender: r => r.getContext().depthRange(...FRONT),
      onAfterRender: r => r.getContext().depthRange(...WHOLE),
    });
    root.visible = false;
    this.view.painter.skin(root);
    this.view.scene.add(root);
  }
  drop() {
    this.figure?.root.removeFromParent();
    this.figure?.root.children[0].geometry.dispose();
    this.figure = this.away = null;
  }
  // stands in its corner at once
  seat(town) {
    this.hold(town);
    this.away = null;
    this.u = 1;
    this.show(true);
  }
  // takes the place of the figure on the map. Gives its place on the screen
  lift(figure) {
    this.hold(figure.town);
    this.away = this.#spot(figure);
    this.u = 0;
    figure.root.visible = false;
    return this.away;
  }
  // from there to its corner. A second call goes on from where it is
  settle(dur) {
    this.show(true);
    const a = this.u;
    this.view.tween('badge', dur, u => (this.u = mix(a, 1, move(u))));
  }
  // back to the figure, which moves on the screen until the camera rests
  home(figure, dur) {
    this.hold(figure.town);
    this.show(true);
    figure.root.visible = false;
    this.back = figure;
    const a = this.u;
    this.view.tween(
      'badge',
      dur,
      u => (this.u = a * (1 - move(u))),
      () => {
        this.back = null;
        figure.root.visible = true;
        this.drop();
      },
    );
  }
  // where a figure of the map stands in the picture, and how many pixels one of its units is
  #spot({ root, s }) {
    const { rig } = this.view,
      { x, y } = rig.project(root.position);
    return { x, y, k: (s * rig.pw * rig.d) / rig.w / rig.depth(root.position) };
  }
  // the same for its corner. slant: how far from above it is seen
  #corner(slant) {
    const { min, max } = this.size,
      [l, t, r, b] = this.box,
      up = Math.cos(slant),
      over = Math.sin(slant),
      top = max.y * up - min.z * over,
      foot = min.y * up - max.z * over,
      k = Math.min((r - l) / (max.x - min.x), (b - t) / (top - foot));
    return { x: (l + r) / 2 - (k * (min.x + max.x)) / 2, y: (t + b) / 2 + (k * (top + foot)) / 2, k };
  }
  // once per picture, after the camera has moved
  step() {
    if (!this.shown || !this.box) return;
    const { rig } = this.view,
      { root } = this.figure,
      slant = rig.slant + clamp(SEEN - rig.slant, -LEANS, LEANS) * this.u,
      to = this.#corner(slant),
      from = this.back ? this.#spot(this.back) : (this.away ?? to),
      [x, y] = ['x', 'y'].map(i => mix(from[i], to[i], this.u)),
      k = Math.exp(mix(Math.log(from.k), Math.log(to.k), this.u));
    rig.at(x, y, this.p);
    root.position.copy(this.p);
    root.scale.setScalar((k * rig.w) / rig.pw);
    root.quaternion.copy(rig.cam.quaternion).multiply(this.q.setFromAxisAngle(X, slant));
  }
}
