// The painter: puts the look on every mesh of a view
import { inParts } from '../core/parts.js';
import { FACE } from '../model/face.js';
import { ChalkNoon } from './styles/chalk.js';

export class Painter {
  constructor(view) {
    this.view = view;
    this.u = 0;
    this.ready = null;
  }
  // the loading picture stays up until the brush is ready
  wear() {
    const v = this.view,
      s = (this.style = new ChalkNoon());
    s.begin();
    this.ready = inParts(s.texture.work);
    v.scene.background.set(s.background);
    v.key.color.set(s.key[0]);
    v.fill.color.set(s.fill[0]);
    v.fill.groundColor.set(s.fill[1]);
    v.effects.paint(s.marks);
    this.lamp(this.u);
    this.skin(v.scene);
    v.shadowDue = 0;
    v.dirty = true;
  }
  // gives every mesh the look's version of its own material. Meshes made later need one more call
  skin(root) {
    root.traverse(o => {
      if (o.isMesh) {
        const d = o.userData;
        d.plain ??= o.material;
        o.material = this.style.material(d.plain, d.kind || 'solid');
      }
    });
  }
  // a material is gone, so the look drops its own version of it
  forget(m) {
    this.style.forget(m);
  }
  lamp(u) {
    this.u = u;
    this.style.lamp(u, this.view.key, this.view.fill);
  }
  // where the lamp hangs, seen from the table. It goes with the camera
  sunWay(out) {
    const { rig, level } = this.view,
      [right, ahead, up] = this.style.sun;
    out.set(0, 0, 0).addScaledVector(rig.r, right).addScaledVector(rig.f, ahead);
    out.y = up * level.sun;
    return out.normalize();
  }
  frame() {
    const { rig, baseH, r, level } = this.view,
      deep = Math.min(((rig.w * rig.ph) / rig.pw) * 1.25, Math.max(level.W, level.H)),
      wide = Math.min(rig.w, Math.max(level.W, level.H)),
      cx = rig.x - rig.r.x * wide * 0.22 - rig.f.x * deep * 0.16,
      cz = rig.z - rig.r.z * wide * 0.22 - rig.f.z * deep * 0.16;
    this.sunWay(FACE.uSunWay.value);
    this.style.frame({
      metres: rig.w / rig.pw,
      dots: r.getPixelRatio(),
      face: baseH,
      pool: [cx, cz, Math.hypot(wide, deep) * 0.78, 0],
    });
  }
}
