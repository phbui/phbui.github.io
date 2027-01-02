// Small drawn effects: dust, a spark, a splash and a puff under the rotors. Every drawing is made here in code, once, on one sheet.
// One texture channel says how far a dot is from line to fill, so each look brings its own two colours. One instanced mesh draws them all.
import * as T from 'three';
import { TAU, clamp, dice, mix } from '../core/math.js';

const CELL = 128, // one drawing
  ACROSS = 4, // eight drawings of an effect lie in two rows of four
  MOST = 24, // on the screen at once
  WIDEST = 160, // pixels
  LINE = 7,
  M = new T.Matrix4(),
  K = new T.Color();

// a lump with an uneven edge. A crescent is a lump with a bite out of its lower side, which old dust turns into
function lump(rnd, x, y, r, { flat = 1, bite = 0 } = {}) {
  const p = Array.from({ length: 9 }, (_, i) => {
      const a = (i / 9) * TAU,
        low = Math.max(0, Math.sin(a)) * bite, // y grows downward
        k = r * (0.82 + rnd() * 0.36) * (1 - low);
      return [x + Math.cos(a) * k, y + Math.sin(a) * k * flat];
    }),
    path = new Path2D();
  p.forEach(([ax, ay], i) => {
    const [bx, by] = p[(i + 1) % 9];
    if (!i) path.moveTo((p[8][0] + ax) / 2, (p[8][1] + ay) / 2);
    path.quadraticCurveTo(ax, ay, (ax + bx) / 2, (ay + by) / 2);
  });
  path.closePath();
  return path;
}
// several shapes as one mass: the line runs round all of them and never between two
function mass(g, shapes) {
  for (const s of shapes) g.stroke(s);
  for (const s of shapes) g.fill(s);
}
// a mark that is thick in the middle and sharp at both ends
function sliver(a, from, to, thick) {
  const c = Math.cos(a),
    s = Math.sin(a),
    m = (from + to) / 2;
  const path = new Path2D();
  path.moveTo(c * from, s * from);
  path.lineTo(c * m - s * thick, s * m + c * thick);
  path.lineTo(c * to, s * to);
  path.lineTo(c * m + s * thick, s * m - c * thick);
  path.closePath();
  return path;
}

// each effect: how many drawings it has, and what is on the one at u, from 0 to 1. The middle of a cell is 0, 0 and its ground lies at y 34
const GROUND = 34;
const EFFECTS = {
  // dust runs out along the ground, rises a little and breaks up
  dust: {
    count: 8,
    draw(g, rnd, u) {
      const out = 1 - (1 - u) ** 2;
      mass(
        g,
        Array.from({ length: 9 }, (_, i) => {
          const side = i / 4 - 1,
            r = mix(17, 3.5, u) * (1.2 - Math.abs(side) * 0.5) * (0.7 + rnd() * 0.6),
            up = out * 22 * (1 - Math.abs(side) * 0.7) * rnd();
          return lump(rnd, side * mix(16, 48, out) + (rnd() - 0.5) * 8, GROUND - r * 0.7 - up, r, { flat: 0.8, bite: u * 0.55 });
        }),
      );
    },
  },
  // five slivers leave the middle, and the last drawing is only their ends
  spark: {
    count: 4,
    draw(g, rnd, u) {
      mass(
        g,
        Array.from({ length: 5 }, (_, i) => {
          const a = -Math.PI / 2 + (i / 5) * TAU + (rnd() - 0.5) * 0.3;
          return sliver(a, mix(3, 42, u), mix(28, 56, Math.sqrt(u)) * (i % 2 ? 0.8 : 1) + 4, mix(7, 2, u));
        }),
      );
    },
  },
  // a crown of drops goes up and comes down, and a ring runs out on the water
  splash: {
    count: 6,
    draw(g, rnd, u) {
      const wide = mix(14, 50, Math.sqrt(u)),
        ring = new Path2D(),
        up = Math.sin(Math.PI * Math.min(1, u * 1.1 + 0.12));
      ring.ellipse(0, GROUND, wide, wide * 0.3, 0, 0, TAU);
      g.save();
      g.lineWidth = mix(12, 4, u);
      g.strokeStyle = g.fillStyle;
      g.stroke(ring);
      g.restore();
      mass(
        g,
        Array.from({ length: 5 }, (_, i) => {
          const side = i / 2 - 1;
          return lump(rnd, side * mix(12, 40, u), GROUND - 6 - up * 52 * (1 - side * side * 0.45), mix(9, 4, u) * (0.8 + rnd() * 0.4), { flat: 1.35 });
        }),
      );
    },
  },
  // two flat curls of air slide apart
  puff: {
    count: 5,
    draw(g, rnd, u) {
      mass(
        g,
        [-1, 1].flatMap(s =>
          [0, 1, 2].map(i => lump(rnd, s * mix(8 + i * 11, 26 + i * 15, u), GROUND - 10 + (i % 2) * 7, mix(14, 4, u) * (1.1 - i * 0.25), { flat: 0.5, bite: u * 0.4 })),
        ),
      );
    },
  },
};
const NAMES = Object.keys(EFFECTS);

function sheet() {
  const w = CELL * ACROSS * 2,
    h = CELL * 2 * Math.ceil(NAMES.length / 2),
    c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d'),
    rnd = dice(17);
  g.fillStyle = '#fff';
  g.strokeStyle = '#808080';
  g.lineWidth = LINE;
  g.lineJoin = 'round';
  NAMES.forEach((name, e) => {
    const { count, draw } = EFFECTS[name];
    for (let i = 0; i < count; i++) {
      const [x, y] = cell(e, i);
      g.save();
      g.beginPath();
      g.rect(x * CELL, y * CELL, CELL, CELL);
      g.clip();
      g.translate((x + 0.5) * CELL, (y + 0.5) * CELL);
      draw(g, rnd, i / (count - 1));
      g.restore();
    }
  });
  const t = new T.CanvasTexture(c);
  t.flipY = false;
  return { map: t, size: [w / CELL, h / CELL] };
}
// where drawing i of effect e lies, in cells from the first row
const cell = (e, i) => [(e % 2) * ACROSS + (i % ACROSS), (e >> 1) * 2 + Math.floor(i / ACROSS)];

export class Effects {
  constructor(view) {
    this.view = view;
    this.list = [];
    const { map, size } = sheet(),
      m = new T.MeshBasicMaterial({ map, transparent: true, depthTest: false, depthWrite: false }),
      up = (GROUND / CELL).toFixed(3); // the ground line of a drawing lies on the point it belongs to
    this.colours = { uFill: { value: new T.Color() }, uLine: { value: new T.Color() } };
    // every drawing faces the viewer. An instance keeps its place and its width in its matrix, and its cell in its colour
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, this.colours);
      sh.vertexShader = sh.vertexShader
        .replace('#include <uv_vertex>', `vMapUv = (instanceColor.xy + vec2(uv.x, 1. - uv.y)) / vec2(${size.map(n => n.toFixed(1))});`)
        .replace(
          '#include <project_vertex>',
          `vec4 mvPosition = viewMatrix * vec4(instanceMatrix[3].xyz, 1.); mvPosition.xy += (position.xy + vec2(0., ${up})) * instanceMatrix[0].x; gl_Position = projectionMatrix * mvPosition;`,
        );
      sh.fragmentShader = sh.fragmentShader
        .replace('void main() {', 'uniform vec3 uFill, uLine;\nvoid main() {')
        .replace(
          '#include <map_fragment>',
          'vec4 ink = texture2D(map, vMapUv); float v = ink.r * ink.a; diffuseColor = vec4(mix(uLine, uFill, smoothstep(.6, .85, v)), smoothstep(.2, .4, v));',
        )
        .replace('#include <color_fragment>', '');
    };
    this.mesh = new T.InstancedMesh(new T.PlaneGeometry(1, 1), m, MOST);
    this.mesh.setColorAt(0, K); // its program is built before the first drawing, and has to know that the cells are there
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 9;
    this.mesh.visible = false;
    view.scene.add(this.mesh);
  }
  // the fill and the line of the look
  paint([fill, line]) {
    this.colours.uFill.value.set(fill);
    this.colours.uLine.value.set(line);
  }
  // at: a point of the level. wide: pixels on the screen
  play(name, { x, y = 0, z }, wide) {
    if (this.view.reduced || this.list.length >= MOST) return;
    this.list.push({ e: NAMES.indexOf(name), born: this.view.hold.n, x, y, z, wide: clamp(wide, 0, WIDEST) });
    this.view.dirty = true;
  }
  clear() {
    this.list = [];
  }
  get live() {
    return this.list.length > 0;
  }
  step() {
    const { rig, hold } = this.view,
      mpp = rig.w / rig.pw;
    this.list = this.list.filter(f => hold.n - f.born < EFFECTS[NAMES[f.e]].count);
    this.list.forEach((f, i) => {
      const w = f.wide * mpp;
      this.mesh.setMatrixAt(i, M.makeScale(w, w, w).setPosition(f.x, f.y, f.z));
      this.mesh.setColorAt(i, K.setRGB(...cell(f.e, hold.n - f.born), 0));
    });
    this.mesh.count = this.list.length;
    this.mesh.visible = this.live;
    if (!this.live) return;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.instanceColor.needsUpdate = true;
  }
}
