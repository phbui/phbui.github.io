import * as T from 'three';
import { C, Instances, Kit, MAT, vec } from '../kit.js';
import { System } from '../system.js';

const CARS = 3,
  STEP = 92;
// One train on the front edge of its school's table. The last car stays unpainted while the degree is not finished.
export class Train extends System {
  // size: how many times bigger it is than on a usual table
  constructor(width, root, work, size) {
    super();
    this.length = width / size;
    const k = new Kit();
    k.box(80, 24, 26, C.white, 0, 4, 0).box(66, 7, 26.6, C.window, 0, 15, 0).box(70, 4, 18, C.chassis, 0, 0, 0);
    this.cars = new Instances(k.geometry(), MAT.tinted, CARS);
    this.cars.tint(i => (i === CARS - 1 && work.unfinished ? C.card : C.red));
    this.blob = new Instances(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), MAT.blob, CARS);
    const g = new T.Group();
    g.scale.setScalar(size);
    g.add(this.cars.mesh, this.blob.mesh);
    root.add(g);
    this.size = size;
    this.u = 0.36;
    this.dir = 1;
    this.wait = 0;
    this.mid = vec(0, 0, 0);
    this.step(0);
    // the train is also a thing to tap, and its place moves with it
    this.piece = {
      id: work.id,
      works: [work.id],
      train: true,
      pos: this.mid,
      half: [140 * size, 18 * size],
      label: work.label,
      count: '',
      rank: 1,
      close: 1.5 * size,
    };
  }
  // it waits while the camera is on it
  update(dt, { live, held }) {
    if (live && !held) this.step(dt);
  }
  step(dt) {
    const room = this.length - 290;
    if (this.wait > 0) this.wait -= dt;
    else {
      const a = this.u * room,
        edge = Math.min(a, room - a),
        v = 115 * Math.min(1, 0.12 + Math.max(0, edge) / 260);
      this.u += (this.dir * v * dt) / room;
      if (this.u >= 1 || this.u <= 0) {
        this.u = Math.max(0, Math.min(1, this.u));
        this.dir *= -1;
        this.wait = 4;
      }
    }
    for (let c = 0; c < CARS; c++) {
      const e = 45 + this.u * room + (CARS - 1 - c) * STEP;
      this.cars.put(c, e, 1, 40);
      this.blob.put(c, e + 8, 1.4, 45, 0, 88, 1, 34);
      if (c === 1) this.mid.set(e, 28, 40).multiplyScalar(this.size);
    }
  }
}
