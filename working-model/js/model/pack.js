// Reads the block files. A file is up to five lists, and a list at the end may be missing:
// blocks, card layers, two that are always empty, and swaps (in a tile: the numbers of the board's blocks it stands in for).
// Numbers are unsigned varints, and signed ones are in zigzag form. Points are differences from the last point, and the running point never resets.
class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  // the engine's triangulation asks for this
  equals(p) {
    return p.x === this.x && p.y === this.y;
  }
}

export function unpack(buffer) {
  const u = new Uint8Array(buffer);
  let i = 0,
    x = 0,
    y = 0;
  const number = () => {
    let shift = 0,
      out = 0,
      b;
    do {
      b = u[i++];
      out |= (b & 127) << shift;
      shift += 7;
    } while (b & 128);
    return out;
  };
  const signed = () => {
    const n = number();
    return n & 1 ? -(n + 1) / 2 : n / 2;
  };
  const list = make => Array.from({ length: i < u.length ? number() : 0 }, make);
  // a shape is a bottom, a top and its rings
  const shape = () => [number() / 2, number() / 2, list(() => list(() => new Point((x += signed()), (y += signed()))))];
  const [blocks, layers, , , swaps] = [shape, shape, shape, shape, number].map(list);
  return { blocks, layers, swaps };
}
