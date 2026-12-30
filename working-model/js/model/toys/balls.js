import * as T from 'three';
import { TAU } from '../../core/math.js';
import { MAT } from '../kit.js';
import { C, Instances, Kit, TOP, Toy, damp, rnd, vec } from './toy.js';

const gauss = () => rnd() + rnd() + rnd() + rnd() - 2,
  COUNT = 6,
  REST = { tilt: 0, form: 0, note: 0, nod: 0 };

// Six balls cross a floor. Each drags a cloud of dots, its guesses about where it is.
export class Balls extends Toy {
  static cast = [
    { x: -100, z: 58, turn: 0.6, pose: 'still' },
    { x: 100, z: 50, turn: -0.7, pose: 'nod' },
  ];
  build(k, g) {
    this.blocks = [
      [-72, -30, 26, 20, 24],
      [-14, -44, 22, 14, 20],
      [44, -34, 28, 24, 22],
      [84, 8, 20, 14, 24],
      [-86, 24, 18, 12, 26],
    ];
    for (const [x, z, w, h, d] of this.blocks) k.box(w, h, d, C.card, x, TOP, z);
    k.cyl(1.8, 1.8, 92, C.ink, 97, TOP, -57, 8);
    k.box(100, 2.4, 2.4, C.ink, 48, TOP + 90, -57);
    k.box(2.4, 2.4, 56, C.ink, 0, TOP + 90, -30);
    k.box(12, 9, 12, C.ink, 0, TOP + 80, -2);
    k.cyl(3.4, 4.4, 5, C.card, 0, TOP + 75, -2);
    this.eye = vec(0, TOP + 75, -2);
    this.D = 16;
    this.R = 7.5;
    this.balls = Array.from({ length: COUNT }, (_, i) => ({
      x: [-52, -18, 18, 62, -60, 66][i],
      z: [2, 26, -14, -4, 48, 44][i],
      vx: 0,
      vz: 0,
      s: 15,
      want: 15,
      gx: 0,
      gz: 0,
      left: 0,
    }));
    this.mesh = new Instances(new T.SphereGeometry(this.R, 20, 14), MAT.card, COUNT);
    this.tint(false);
    this.dots = new Instances(new T.SphereGeometry(1.25, 6, 4), MAT.ink, COUNT * this.D);
    this.g = Array.from({ length: COUNT * this.D }, () => [gauss(), gauss(), rnd() * TAU]);
    this.blob = Instances.blobs(COUNT, 20);
    // what the camera sees, drawn as four thin lines and a frame
    const f = [
        [-100, -62],
        [100, -62],
        [100, 62],
        [-100, 62],
      ].map(([x, z]) => vec(x, TOP + 0.6, z)),
      s = new Kit();
    f.forEach((p, i) => {
      s.bar(this.eye, p, 0.7, C.ink);
      s.bar(p, f[(i + 1) % 4], 1, C.ink);
    });
    this.sight = s.mesh(false);
    this.sight.visible = false;
    // the cast of the scene: Inspector Cone, his notebook and his form
    const c = new Kit();
    c.box(19, 2, 19, C.red, 0, 0, 0);
    c.cyl(1.6, 7.6, 25, C.red, 0, 2, 0, 24);
    c.cyl(3.55, 5.35, 7.4, C.card, 0, 11.2, 0, 24);
    this.cone = c.mesh();
    this.cone.rotation.order = 'YXZ';
    const n = new Kit();
    n.box(4.6, 6, 0.8, C.card, 0, 0, 0);
    n.box(4.7, 0.7, 0.9, C.ink, 0, 5.4, 0);
    for (let i = 0; i < 3; i++) n.box(3, 0.35, 0.9, C.ink, 0, 1.4 + i * 1.2, 0.02);
    this.note = n.mesh();
    const p = new Kit();
    p.box(30, 40, 0.8, C.card, 0, 0, 0);
    for (let i = 0; i < 8; i++) p.box(i ? 22 - (i % 3) * 4 : 14, 0.9, 0.3, C.ink, i ? -((i % 3) * 2) : 0, 34 - i * 4, 0.45);
    p.box(7, 5, 0.3, C.ink, 9, 2.5, 0.3);
    this.form = p.mesh();
    g.add(this.mesh.mesh, this.dots.mesh, this.blob.mesh, this.sight, this.cone, this.note, this.form);
    this.scene = null;
    this.hop = 0;
    this.a = { ...REST };
    this.b = { ...this.a };
    this.cone.position.set(22, TOP, 42);
    this.step(0);
  }
  // in the scene the five other balls go grey and lose their dots, so Marble is the one with the guesses
  tint(on) {
    this.tinted = on;
    this.mesh.tint(i => (on && i ? C.dull : C.white));
  }
  far(on) {
    this.dots.mesh.visible = !on;
  }
  // whoever speaks hops twice
  speak(who) {
    this.who = who;
    this.hop = who ? 0.7 : 0;
  }
  free(b) {
    for (let i = 0; i < 30; i++) {
      b.gx = -90 + rnd() * 180;
      b.gz = -50 + rnd() * 100;
      if (Math.hypot(b.gx - b.x, b.gz - b.z) < 60) continue;
      if (
        this.blocks.every(([x, z, w, , d]) => Math.hypot(b.gx - x, b.gz - z) > Math.max(w, d) * 0.5 + 14) &&
        Math.hypot(b.gx - 22, b.gz - 42) > 26
      )
        break;
    }
    b.left = 14;
  }
  // nothing ever overlaps, whatever the steering does
  apart() {
    const { balls, R } = this;
    for (const b of balls)
      for (const [x, z, w, , d] of this.blocks) {
        const ex = b.x - x,
          ez = b.z - z,
          px = w / 2 + R + 1.2 - Math.abs(ex),
          pz = d / 2 + R + 1.2 - Math.abs(ez);
        if (px > 0 && pz > 0) {
          if (px < pz) b.x += Math.sign(ex || 1) * px;
          else b.z += Math.sign(ez || 1) * pz;
        }
      }
    for (let i = 0; i < COUNT; i++)
      for (let j = i + 1; j < COUNT; j++) {
        const a = balls[i],
          b = balls[j],
          ex = b.x - a.x,
          ez = b.z - a.z,
          r = Math.hypot(ex, ez) || 1,
          o = (R * 2 + 2.4 - r) / 2;
        if (o > 0) {
          a.x -= (ex / r) * o;
          a.z -= (ez / r) * o;
          b.x += (ex / r) * o;
          b.z += (ez / r) * o;
        }
      }
  }
  // the cone, its sight, the note and the form
  act(dt, lift) {
    const { a, b, scene: sc } = this;
    for (const k in a) a[k] = damp(a[k], b[k], 5, dt);
    b.nod *= Math.exp(-dt * 3);
    this.sight.visible = sc ? sc.cam : this.on;
    this.cone.rotation.x = -a.tilt * 0.42 + a.nod * 0.12;
    this.cone.rotation.z = Math.sin(this.t * 1.1) * 0.02;
    this.note.visible = !!sc;
    this.form.visible = a.form > 0.02;
    const cx = this.cone.position.x,
      cz = this.cone.position.z;
    this.cone.position.y = TOP + lift;
    this.note.position.set(cx - 7.5, TOP + 11 + lift, cz + 7);
    this.note.rotation.set(-0.3, -0.25 + a.note * 0.9, 0);
    this.note.scale.setScalar(sc && sc.shut ? 0.6 : 1);
    this.form.position.set(cx + 19, TOP - 42 * (1 - a.form), cz - 8);
    this.form.rotation.y = -0.25;
  }
  step(dt) {
    this.t += dt;
    const { balls, R } = this,
      sc = this.scene;
    if (this.tinted !== !!sc) this.tint(!!sc);
    this.hop = Math.max(0, this.hop - dt);
    const hop = sc ? Math.abs(Math.sin((this.hop / 0.35) * Math.PI)) * (this.hop > 0.35 ? 9 : 5) : 0,
      up = this.who === 'Marble' ? hop : 0,
      lift = hop - up;
    this.apart();
    balls.forEach((b, i) => {
      let speed = this.on || sc ? 34 : 34 * Math.max(0, Math.sin(this.t * 0.9 + i * 1.9) + 0.55);
      if (sc) {
        const m = sc.marks[i];
        b.gx = m[0];
        b.gz = m[1];
        speed = i ? 34 : 14;
      } else {
        b.left -= dt;
        if (b.left < 0 || Math.hypot(b.gx - b.x, b.gz - b.z) < 7) this.free(b);
      }
      let dx = b.gx - b.x,
        dz = b.gz - b.z,
        l = Math.hypot(dx, dz) || 1;
      const near = sc ? Math.min(1, l / 8) : 1;
      dx = (dx / l) * near;
      dz = (dz / l) * near;
      if (!(sc && i === 0)) {
        for (const [x, z, w, , d] of this.blocks) {
          const ex = b.x - x,
            ez = b.z - z,
            r = Math.hypot(ex, ez),
            lim = Math.max(w, d) * 0.6 + R + 4;
          if (r < lim) {
            const p = (1 - r / lim) * 4;
            dx += (ex / r) * p - (ez / r) * p * 0.6;
            dz += (ez / r) * p + (ex / r) * p * 0.6;
          }
        }
        if (!sc) {
          const ex = b.x - 22,
            ez = b.z - 42,
            r = Math.hypot(ex, ez) || 1,
            lim = R + 21;
          if (r < lim) {
            const p = (1 - r / lim) * 6;
            dx += (ex / r) * p;
            dz += (ez / r) * p;
          }
        }
        balls.forEach((o, j) => {
          if (j === i) return;
          const ex = b.x - o.x,
            ez = b.z - o.z,
            r = Math.hypot(ex, ez) || 1,
            lim = R * 2 + 8;
          if (r < lim) {
            const p = (1 - r / lim) * 2.6;
            dx += (ex / r) * p - (ez / r) * p * 0.7;
            dz += (ez / r) * p + (ex / r) * p * 0.7;
          }
        });
      }
      l = Math.hypot(dx, dz);
      if (l > 1) {
        dx /= l;
        dz /= l;
      }
      b.vx = damp(b.vx, dx * speed, 5, dt);
      b.vz = damp(b.vz, dz * speed, 5, dt);
      b.x = Math.max(-96, Math.min(96, b.x + b.vx * dt));
      b.z = Math.max(-57, Math.min(57, b.z + b.vz * dt));
      b.want = sc ? (i ? 3 : sc.sigma) : this.on ? 2.6 : 15;
      b.s = damp(b.s, b.want, 2.2, dt);
      this.mesh.put(i, b.x, TOP + R + (i ? 0 : up), b.z);
      this.blob.put(i, b.x + 3, TOP + 0.5, b.z - 1, 0, R * 1.15, 1, R * 0.95);
      for (let j = 0; j < this.D; j++) {
        const [p, q, w] = this.g[i * this.D + j],
          wob = Math.sin(this.t * 1.3 + w) * 0.12,
          fall = sc && sc.fall && !i && j < 2;
        this.dots.put(
          i * this.D + j,
          b.x + (p + wob) * b.s * 1.5,
          TOP + (fall ? 1 : 1.5 + (sc && !i ? Math.abs(q) * b.s * 0.5 : 0)),
          b.z + (q - wob) * b.s * 1.1,
          0,
          sc ? (i ? 0 : 0.9) : 1.1,
        );
      }
    });
    this.act(dt, lift);
  }
  // the scene calls these beats by name
  play(beat) {
    if (beat === null) {
      this.scene = null;
      Object.assign(this.b, REST);
      return;
    }
    const rest = [
      [-10, 40],
      [-64, 8],
      [-46, -10],
      [-26, 4],
      [50, -4],
      [68, 14],
    ];
    this.scene ??= { marks: rest, sigma: 7, cam: false };
    const s = this.scene,
      b = this.b;
    ({
      start: () => {
        Object.assign(s, { marks: rest, sigma: 7, cam: false, fall: false, shut: false });
        Object.assign(b, REST);
      },
      page: () => {
        b.note = b.note > 0.5 ? 0 : 1;
        b.nod = 1;
        s.shut = false;
        b.form = 0;
      },
      spread: () => {
        s.sigma = 15;
      },
      lean: () => {
        s.marks = [[1, 41], ...rest.slice(1)];
      },
      fall: () => {
        s.fall = true;
      },
      look: () => {
        b.tilt = 1;
      },
      shrink: () => {
        s.cam = true;
        s.sigma = 1.2;
      },
      form: () => {
        b.tilt = 0;
        b.form = 1;
      },
      cross: () => {
        b.form = 0;
        s.marks = [s.marks[0], [68, 8], [48, -10], [30, 6], [-32, 6], [-52, -8]];
      },
      shut: () => {
        s.shut = true;
        b.nod = 1;
        b.note = 0;
      },
    })[beat]?.();
  }
}
