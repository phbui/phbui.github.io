// The one clock for everything that is drawn in held steps: figures, the drone's poses and small effects. The camera, the toys and rising blocks move in every picture.
export class Hold {
  n = -1; // the number of the drawing that is up now
  constructor(fps) {
    this.fps = fps;
  }
  // t in seconds. True when a new drawing is due
  tick(t) {
    const n = Math.floor(t * this.fps + 1e-6);
    if (n === this.n) return false;
    this.n = n;
    return true;
  }
}
