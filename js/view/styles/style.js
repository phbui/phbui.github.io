// The base of every look. One subclass is one look: its page colours, its inks, its light, its brush and its paint.
// All paint happens inside the material, so no look needs a full-screen pass.
import * as T from 'three';
import { CARD, PLATE, SHADOW } from '../../data/tokens.js';
import { FACE } from '../../model/face.js';
import { RISE } from '../../model/rise.js';
import { BrushTexture } from './brush.js';
import { FRAGMENT_FILL, FRAGMENT_HEAD, FRAGMENT_PAINT, KINDS, VERTEX_BODY, VERTEX_HEAD } from './shader.js';

// the size of a dot for the paint, in pixels of the page. It is fixed, so a change of the sharpness never changes a window, a stroke or a shadow's edge
const DOT = 0.8;

export class Style {
  // id is the name in the address, label the name on the button, and about a line for the about card
  static id = '';
  static label = '';
  static about = '';
  // the colours of the page round the model
  static page = {};
  // the little town of the loading animation. A look without one shows it in plain card
  static town = {
    wall: CARD.card,
    roof: CARD.white,
    brick: CARD.red,
    gold: CARD.gold,
    glass: CARD.glass,
    leaf: CARD.leaf,
    ground: CARD.path,
    foot: CARD.chassis,
    dark: CARD.window,
  };
  // the paints the shader may use, and the three that show the look on its button
  static inks = {};
  static chips = [];
  static get swatch() {
    return this.chips.map(c => this.inks[c] ?? c);
  }
  brush = null;
  paint = '';
  // the lamp: right, forward and up, seen from the camera. Then the strength of the lamp and of the fill light, off and on
  sun = [-866, -500, 850];
  key = [CARD.white, 1, 1];
  fill = [CARD.white, CARD.white, 0, 0];
  blob = SHADOW;
  // the fill and the line of the small drawn effects
  marks = [PLATE.paper, CARD.ink];
  stroke = 420;
  wobble = 5;
  get inks() {
    return this.constructor.inks;
  }
  get background() {
    return this.constructor.page.table;
  }
  constructor() {
    this.made = new Map();
    this.uniforms = null;
  }
  // how many times one dot of a block reads the brush
  get reads() {
    return 2;
  }
  // called once when the look is chosen
  begin() {
    this.texture = new BrushTexture(this.brush);
    const v = x => ({ value: x });
    this.uniforms = {
      uBrush: v(this.texture.texture),
      uScale: v(new Float32Array([1, 0, 1 / 2600, 0])),
      uPool: v(new Float32Array([0, 0, 1e4, 0])),
      uMetres: v(1),
      uLamp: v(0),
      uDots: v(1),
      uFace: v(0),
      uWobble: v(this.wobble),
      uKey: v(this.key[2]),
      ...RISE,
      ...FACE,
    };
    for (const [k, c] of Object.entries(this.inks)) this.uniforms[k] = v(new T.Color(c));
  }
  material(base, kind) {
    const key = base.uuid + kind;
    let m = this.made.get(key);
    if (m) return m;
    if (base.isMeshBasicMaterial) {
      if (!base.transparent || base.map) return base;
      m = base.clone();
      m.color.set(this.blob[0]);
      m.opacity = this.blob[1];
    } else {
      m = base.clone();
      if (kind === 'desk') m.map = null;
      const n = KINDS[kind] ?? 5,
        inks = Object.keys(this.inks);
      m.onBeforeCompile = sh => {
        Object.assign(sh.uniforms, this.uniforms);
        const head = `#define KIND ${n}\n`;
        sh.vertexShader =
          head +
          sh.vertexShader
            .replace('#include <common>', '#include <common>' + VERTEX_HEAD)
            .replace('#include <begin_vertex>', '#include <begin_vertex>' + VERTEX_BODY);
        sh.fragmentShader =
          head +
          sh.fragmentShader
            .replace(
              'void main() {',
              FRAGMENT_HEAD + (inks.length ? `uniform vec3 ${inks.join(', ')};\n` : '') + this.paint + '\nvoid main() {',
            )
            .replace('#include <lights_lambert_fragment>', FRAGMENT_FILL + '#include <lights_lambert_fragment>')
            .replace('#include <opaque_fragment>', FRAGMENT_PAINT);
      };
      m.customProgramCacheKey = () => [this.constructor.id, n].join();
    }
    this.made.set(key, m);
    return m;
  }
  // a material that belonged to one level only
  forget(base) {
    for (const [k, m] of this.made)
      if (k.startsWith(base.uuid)) {
        m.dispose();
        this.made.delete(k);
      }
  }
  lamp(u, key, fill) {
    key.intensity = this.key[1] + (this.key[2] - this.key[1]) * u;
    fill.intensity = this.fill[2] + (this.fill[3] - this.fill[2]) * u;
    if (this.uniforms) {
      this.uniforms.uLamp.value = u;
      this.uniforms.uKey.value = key.intensity;
    }
  }
  // metres: how many a pixel of the page shows. dots: how many dots of the screen it has
  frame({ metres, dots, face, pool }) {
    const u = this.uniforms;
    if (!u) return;
    const l = Math.log2((metres * this.stroke) / 1.5),
      i = Math.floor(l);
    u.uScale.value.set([2 ** -i, l - i]);
    u.uMetres.value = metres * DOT;
    u.uDots.value = dots;
    u.uFace.value = face;
    u.uPool.value.set(pool);
  }
  dispose() {
    for (const m of this.made.values()) m.dispose();
    this.made.clear();
    this.texture?.dispose();
    this.texture = null;
  }
}
