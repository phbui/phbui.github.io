// Brush textures, painted in code from a fixed seed. Red is stroke height, green is grain, blue is the darkness at which a hatch line appears.
import * as T from 'three';
import { dice } from '../../core/math.js';

const N = 512;
const sheet = () => {
  const c = document.createElement('canvas');
  c.width = c.height = N;
  return c.getContext('2d', { willReadFrequently: true });
};
// spreads the values evenly over 0 to 255, so a cut at 30 percent always covers 30 percent of the paint
function even(data, o) {
  const n = new Uint32Array(256),
    to = new Uint8Array(256);
  for (let i = o; i < data.length; i += 4) n[data[i]]++;
  let a = 0;
  const all = data.length / 4;
  for (let i = 0; i < 256; i++) {
    to[i] = ((a + n[i] / 2) / all) * 255;
    a += n[i];
  }
  for (let i = o; i < data.length; i += 4) data[i] = to[data[i]];
}

export class BrushTexture {
  constructor(brush = {}) {
    this.g = sheet();
    this.texture = new T.CanvasTexture(this.g.canvas);
    this.texture.wrapS = this.texture.wrapT = T.RepeatWrapping;
    this.texture.anisotropy = 4;
    this.work = this.#paint(brush);
  }
  // a generator, because the page is still loading while the first one is painted
  *#paint({
    seed = 9,
    strokes = 620,
    length = [70, 170],
    width = [12, 26],
    bristles = 9,
    dry = 0.5,
    tilt = 0.5,
    hatch = false,
  }) {
    const rnd = dice(seed),
      { g } = this,
      S = 'rgb(128,128,128)';
    g.fillStyle = S;
    g.fillRect(0, 0, N, N);
    g.lineCap = 'round';
    // every stroke is a bundle of bristles that start and end raggedly and carry a little more or less paint
    for (let i = 0; i < strokes; i++) {
      const v = rnd() * 255,
        l = length[0] + rnd() * (length[1] - length[0]),
        w = width[0] + rnd() * (width[1] - width[0]),
        a = (rnd() - 0.5) * tilt,
        bend = (rnd() - 0.5) * l * 0.16,
        x = rnd() * N,
        y = rnd() * N,
        hair = Array.from({ length: bristles }, () => [rnd(), rnd(), rnd()]),
        m = l * 0.6 + w;
      for (const ox of [-N, 0, N])
        for (const oy of [-N, 0, N]) {
          const X = x + ox,
            Y = y + oy;
          if (X < -m || X > N + m || Y < -m || Y > N + m) continue;
          g.save();
          g.translate(X, Y);
          g.rotate(a);
          hair.forEach(([p, q, r], k) => {
            const z = Math.max(0, Math.min(255, v + (r - 0.5) * 90 * dry)) | 0,
              t = (k + 0.5) / bristles - 0.5,
              y0 = t * w,
              s = -l / 2 + p * l * 0.16 * (1 + dry),
              e = l / 2 - q * l * 0.3 * (1 + dry);
            g.globalAlpha = 1 - dry * 0.55 * r;
            g.strokeStyle = `rgb(${z},${z},${z})`;
            g.lineWidth = (w / bristles) * 1.35;
            g.beginPath();
            g.moveTo(s, y0);
            g.quadraticCurveTo(0, y0 + bend, e, y0 * 0.8);
            g.stroke();
          });
          g.restore();
        }
      yield;
    }
    const out = g.getImageData(0, 0, N, N),
      d = out.data,
      noise = new Float32Array(N * N);
    // grain: four sizes of noise laid over each other, each one wrapping round so the tile has no seam
    for (const [k, amount] of [
      [512, 0.34],
      [128, 0.3],
      [48, 0.22],
      [16, 0.14],
    ]) {
      const z = new Float32Array(k * k),
        q = k / N;
      for (let i = 0; i < z.length; i++) z[i] = rnd();
      yield;
      for (let y = 0; y < N; y++) {
        const v = y * q,
          y0 = v | 0,
          fy = v - y0,
          y1 = (y0 + 1) % k;
        for (let x = 0; x < N; x++) {
          const u = x * q,
            x0 = u | 0,
            fx = u - x0,
            x1 = (x0 + 1) % k,
            i = y * N + x;
          noise[i] +=
            amount *
            ((z[y0 * k + x0] * (1 - fx) + z[y0 * k + x1] * fx) * (1 - fy) +
              (z[y1 * k + x0] * (1 - fx) + z[y1 * k + x1] * fx) * fy);
        }
        yield;
      }
    }
    for (let i = 0; i < N * N; i++) d[i * 4 + 1] = noise[i] * 255;
    even(d, 0);
    yield;
    even(d, 1);
    yield;
    if (hatch) {
      const h = sheet();
      h.fillStyle = '#000';
      h.fillRect(0, 0, N, N);
      for (const [v, off, dir] of [
        [96, 8, -1],
        [142, 0, -1],
        [196, 16, 1],
        [246, 0, 1],
      ])
        for (let i = -17; i < 34; i++) {
          const x = i * 32 + off,
            k = [0, 1, 2, 3].map(j => Math.sin((i & 15) * 2.4 + j * 1.9 + v) * 2.2);
          h.strokeStyle = `rgb(${v},${v},${v})`;
          h.lineWidth = 2.5 + Math.sin((i & 15) * 1.7 + v) * 0.7;
          h.beginPath();
          h.moveTo(x, 0);
          h.bezierCurveTo(
            x + (dir * N) / 3 + k[0],
            N / 3 + k[1],
            x + (dir * N * 2) / 3 - k[2],
            (N * 2) / 3 + k[3],
            x + dir * N,
            N,
          );
          h.stroke();
        }
      const hd = h.getImageData(0, 0, N, N).data;
      for (let i = 0; i < N * N; i++) d[i * 4 + 2] = hd[i * 4];
    } else for (let i = 0; i < N * N; i++) d[i * 4 + 2] = 0;
    for (let i = 3; i < d.length; i += 4) d[i] = 255;
    g.globalAlpha = 1;
    g.putImageData(out, 0, 0);
    this.texture.needsUpdate = true;
  }
  dispose() {
    this.texture.dispose();
  }
}
