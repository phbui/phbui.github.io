// Small numbers work that every layer shares.
export const RAD = Math.PI / 180;
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
// moves a toward b by the same share per second, whatever the frame rate
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export const now = () => performance.now();
// random numbers from a fixed seed, so every visit builds the same thing
export const dice = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
// a cubic curve with the four numbers CSS uses, as a function from 0..1 to 0..1
export const bezier = (x1, y1, x2, y2) => {
  const at = (a, b, t) => ((1 + 3 * a - 3 * b) * t + 3 * b - 6 * a) * t * t + 3 * a * t;
  return x => {
    if (x <= 0 || x >= 1) return clamp(x, 0, 1);
    let lo = 0,
      hi = 1;
    for (let i = 0; i < 20; i++) {
      const t = (lo + hi) / 2;
      if (at(x1, x2, t) < x) lo = t;
      else hi = t;
    }
    return at(y1, y2, (lo + hi) / 2);
  };
};
