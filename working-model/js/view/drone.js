// The drone leads and the camera follows.
import * as T from 'three';
import { clamp, mix, wrap } from '../core/math.js';
import { C, Instances, Kit, MAT, vec } from '../model/kit.js';
import { move } from './motion.js';

const BODY = 42, // from rotor to rotor, in its own metres
  WIDE = [18, 27], // how wide it is on the screen, in pixels: over a figure on the world, and in a whole view of a city
  SQUASH = 0.8,
  PUFF = 96, // pixels
  DUST = 128;

export class Drone {
  constructor(view) {
    this.view = view;
    const k = new Kit();
    k.box(15, 6, 21, C.ink, 0, -3, 0);
    k.box(8, 3, 9, C.motor, 0, 3, -2);
    k.ball(3.6, C.motor, 0, -4.4, -8);
    k.ball(1.7, C.card, 0, -5, -11);
    for (const s of [-1, 1]) {
      k.bar(vec(-16, 1, -16 * s), vec(16, 1, 16 * s), 2.2, C.ink);
      for (const z of [-16, 16]) {
        k.cyl(2.2, 2.2, 6, C.ink, 16 * s, -1, z, 10);
        k.add(new T.TorusGeometry(9.6, 0.7, 5, 24), C.ink, 16 * s, 4, z, Math.PI / 2, 0, 0);
      }
    }
    this.root = new T.Group();
    this.root.rotation.order = 'YXZ';
    this.root.add(k.mesh(false, 'drone'));
    const b = new Kit();
    b.box(17, 0.6, 2, C.ink, 0, 0, 0);
    this.blades = new Instances(b.geometry(), MAT.solid, 4);
    this.root.add(this.blades.mesh);
    this.blob = new T.Mesh(new T.CircleGeometry(1, 24).rotateX(-Math.PI / 2), MAT.blob);
    view.scene.add(this.root, this.blob);
    this.at = null;
    this.pos = vec(0, 0, 0);
    this.last = vec(0, 0, 0);
    this.goal = vec(0, 0, 0);
    this.way = vec(0, 0, 0);
    this.shape = vec(1, 1, 1);
    this.bob = 0;
    this.u = 1;
    this.left = this.landed = null; // the drawings on which it left and stopped. -1: it stopped, and the next drawing shows it
    for (let i = 0; i < 4; i++) this.blades.put(i, i & 1 ? 16 : -16, 5.4, i & 2 ? 16 : -16, i);
  }
  // flies to a thing on the level, or away when there is none
  hover(id) {
    const { view } = this,
      p = id && view.placeOf(id);
    this.at = p ? id : null;
    this.from = this.pos.clone();
    this.u = view.reduced || !p ? 1 : 0;
    this.left = this.landed = null;
    const d = p ? this.from.distanceTo(p.pos) : 0;
    if (p && (d > 9000 || !this.seen)) {
      this.pos.copy(p.pos).add(vec(-900, 700, 500));
      this.from.copy(this.pos);
      this.seen = true;
    } else if (this.u === 0 && this.root.visible) view.effects.play('puff', this.pos, PUFF);
    // it leads, so it is there before the camera
    this.time = clamp(0.5 + d / 5000, 0.5, 0.85);
  }
  // the path is smooth. Everything the drone does with its body changes once per drawing
  step(dt) {
    const { view, root: dr, blob } = this,
      { rig } = view,
      p = this.at && view.placeOf(this.at);
    dr.visible = blob.visible = !!p && !view.inScene && !view.travelling;
    if (!dr.visible) {
      this.u = 1;
      this.left = this.landed = null;
      return;
    }
    const { steady } = view.level,
      close = steady ? 0 : clamp((1600 - rig.w) / 1200, 0, 1),
      scale = Math.max(steady ? 0 : 0.85, (WIDE[+!steady] * (rig.w / rig.pw)) / BODY);
    const goal = this.goal
      .copy(p.pos)
      .addScaledVector(rig.r, mix(steady ? 0 : -30 * scale, p.pin ? -46 : -88, close))
      .addScaledVector(rig.f, mix(0, 30, close));
    goal.y += mix((steady ? p.tall[1] + p.half[1] * 2 : 60) + 21 * scale, p.pin ? 10 : 74, close);
    if (this.u < 1) {
      this.u = Math.min(1, this.u + dt / this.time);
      const e = move(this.u);
      this.pos.lerpVectors(this.from, goal, e);
      this.pos.y += Math.sin(Math.PI * e) * clamp(this.from.distanceTo(goal) * 0.12, 0, 260);
      if (this.u >= 1) this.landed = -1;
    } else this.pos.copy(goal);
    if (view.drawing) this.#pose(p, scale);
    dr.position.copy(this.pos);
    dr.position.y += this.bob * scale;
    dr.scale.copy(this.shape).multiplyScalar(scale);
    blob.visible = !steady && p.half[0] > 60 && this.u >= 1;
    blob.position.set(this.pos.x + 22, p.pos.y + 1.4 * Math.min(1, scale), this.pos.z - 12);
    blob.scale.set(17 * scale, 1, 13 * scale);
  }
  // one drawing. It stretches along its path once when it leaves. It squashes once when it stops, raises dust and then holds still for two drawings
  #pose(p, scale) {
    const { view, root: dr } = this,
      { n } = view.hold,
      way = this.way.subVectors(this.pos, this.last),
      lengths = way.length() / (BODY * scale), // how many of its own lengths it moved since the last drawing
      flying = this.u < 1,
      first = flying && this.left === null && lengths > 0.5;
    this.last.copy(this.pos);
    this.shape.setScalar(1);
    if (first) {
      this.left = n;
      const s = 1 + Math.min(lengths * 0.12, 0.6),
        thin = 1 / Math.sqrt(s);
      this.shape.set(thin, thin, s);
    }
    if (this.landed === -1) {
      this.landed = n;
      this.shape.set(1 / Math.sqrt(SQUASH), SQUASH, 1 / Math.sqrt(SQUASH));
      view.effects.play('dust', { x: this.pos.x + 22, y: p.pos.y, z: this.pos.z - 12 }, DUST);
    }
    if (flying && lengths > 0.1) {
      const turn = wrap(Math.atan2(-way.x, -way.z) - dr.rotation.y);
      dr.rotation.y += first ? turn : turn * 0.6;
    }
    dr.rotation.x = flying ? -clamp(lengths * 0.16, 0, 0.42) : 0;
    const still = view.paused && !flying;
    // at rest it bobs in six drawings a second
    this.bob = still || flying || this.posing ? 0 : Math.sin((n >> 1) * 0.35) * 2.4;
    if (!still) for (let i = 0; i < 4; i++) this.blades.put(i, i & 1 ? 16 : -16, 5.4, i & 2 ? 16 : -16, n * 2.2 + i);
  }
  // it still has a landing to draw
  get posing() {
    return this.landed !== null && (this.landed === -1 || this.view.hold.n - this.landed < 3);
  }
  get busy() {
    return this.u < 1;
  }
}
