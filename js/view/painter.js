// The painter: puts one look on every mesh of a view and takes it off again
import { inParts } from '../core/parts.js';
import { FACE } from '../model/face.js';
import { styleClass } from './styles/index.js';

export class Painter {
  constructor(view) {
    this.view = view;
    this.u = 0;
    this.ready = null;
  }
  // resolves when the view wears the look, or a newer wish has come. The old one stays until the brush of the new one is painted and its programs are built, so nothing stops
  async use(id) {
    const S = styleClass(id),
      next = this.style?.constructor === S ? null : new S();
    this.next = next;
    if (!next) return;
    next.begin();
    const { work } = next.texture ?? {},
      painted = work && inParts(work);
    if (!this.style) {
      // the loading picture stays up until the first brush is ready
      this.ready = painted;
      return this.#wear(next);
    }
    await painted;
    if (this.next === next) await this.view.practise(next);
    if (this.next === next) this.#wear(next);
    else next.dispose();
  }
  #wear(next) {
    const old = this.style,
      v = this.view;
    this.style = next;
    this.next = null;
    v.scene.background.set(this.style.background);
    v.key.color.set(this.style.key[0]);
    v.fill.color.set(this.style.fill[0]);
    v.fill.groundColor.set(this.style.fill[1]);
    v.effects.paint(this.style.marks);
    this.lamp(this.u);
    this.skin(v.scene);
    old?.dispose();
    v.shadowDue = 0;
    v.dirty = true;
  }
  // gives every mesh the look's version of its own material. Meshes made later need one more call
  skin(root, style = this.style) {
    root.traverse(o => {
      if (o.isMesh) {
        const d = o.userData;
        d.plain ??= o.material;
        o.material = style.material(d.plain, d.kind || 'solid');
      }
    });
  }
  // a material is gone, so the look drops its own version of it
  forget(m) {
    this.style.forget(m);
    this.next?.forget(m);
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
