// The picture that goes away. When one level takes the place of another, the last picture of the old one stays in front for a moment. It goes on growing while it fades, so the move has no cut and no empty picture.
// It is a copy that never leaves the graphics chip, drawn as one flat sheet, and it is gone as soon as it has faded.
import * as T from 'three';
import { TIME } from '../data/tokens.js';

const LAST = TIME.sheet / 1000,
  [CUSTOM, ZERO, ONE, ALPHA, REST] = [5, 200, 201, 204, 205]; // three.js's numbers for how a sheet mixes with what is behind it

export class Dissolve {
  constructor(view) {
    this.view = view;
    this.now = { uAt: { value: new T.Vector2(0.5, 0.5) }, uGrown: { value: 1 }, uLeft: { value: 1 } };
    const m = new T.MeshBasicMaterial({ map: this.#sheet(1, 1), depthTest: false, depthWrite: false });
    // it is drawn after the model and before the badge, so it does not count as transparent
    Object.assign(m, { blending: CUSTOM, blendSrc: ALPHA, blendDst: REST, blendSrcAlpha: ZERO, blendDstAlpha: ONE });
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, this.now);
      sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', 'vec4 mvPosition = vec4(position, 1.); gl_Position = vec4(position.xy * 2., 0., 1.);');
      sh.fragmentShader = sh.fragmentShader
        .replace('void main() {', 'uniform vec2 uAt; uniform float uGrown, uLeft;\nvoid main() {')
        .replace('#include <opaque_fragment>', 'gl_FragColor = vec4(texture2D(map, uAt + (vMapUv - uAt) / uGrown).rgb, uLeft);')
        .replace('#include <colorspace_fragment>', ''); // the copy has the colours of the screen already
    };
    m.customProgramCacheKey = () => 'dissolve';
    this.mesh = new T.Mesh(new T.PlaneGeometry(1, 1), m);
    Object.assign(this.mesh, { frustumCulled: false, visible: false, renderOrder: 1 });
    view.scene.add(this.mesh);
  }
  // an empty sheet that takes a copy of the picture
  #sheet(width, height) {
    const t = new T.CanvasTexture({ width, height });
    return Object.assign(t, { isFramebufferTexture: true, generateMipmaps: false, minFilter: t.magFilter });
  }
  // keeps the picture that draw() makes
  take(draw) {
    const { r } = this.view,
      { x, y } = r.getDrawingBufferSize(new T.Vector2()),
      sheet = this.#sheet(x, y);
    draw();
    r.copyFramebufferToTexture(sheet);
    this.mesh.material.map.dispose();
    this.mesh.material.map = sheet;
  }
  // grow: how much bigger it gets while it fades. at: the point of the screen that stays where it is
  play(grow, { x, y }) {
    const { view, mesh, now } = this,
      { cw, left, ph } = view.rig;
    now.uAt.value.set((x + left) / cw, 1 - y / ph);
    mesh.visible = true;
    const show = u => {
      now.uLeft.value = 1 - u;
      now.uGrown.value = 1 + grow * u;
    };
    show(0);
    // a fade is not a move, so it stays with reduced motion, and there it waits for the new picture
    const done = () => {
      mesh.visible = false;
      mesh.material.map.dispose();
    };
    view.anims.set('dissolve', { t: 0, dur: LAST, fn: show, done, holds: view.reduced });
  }
}
