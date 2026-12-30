// The dearest thing goes first: the sharpness of the picture and the dots of the shadow map. Then the figures stand still, then a tile gets coarser blocks sooner, see detail.js, and last every second picture is left out. No step takes a block away or changes the paint, so no step has to compile anything.
// A phone starts low, and climbs one step at most unless the visitor asks for more. Pictures in a row say how the machine keeps up. A phone that saves power draws 30 pictures a second whatever they cost, and that is good enough.
// It takes two steps down at once after a few very late pictures, and one after two seconds of slow ones. It steps up only at rest, after six good seconds, and never after a step down, so a step that has failed is not tried again.
const SPAN = 2, // seconds that one measurement takes
  LATE = 0.1, // seconds. A picture this late is a jam
  JAMS = 3, // so many of them in one span are enough
  POOR = 36, // milliseconds for a picture, on average over a span. Saving power gives 33
  GOOD = 18.5,
  SPANS = 3, // good spans before a step up
  GAIN = 0.92, // a step down has paid when a picture takes less than this share of the time before
  SETTLE = 3; // pictures after a step that do not count

export class QualityLadder {
  constructor(view, phone) {
    this.view = view;
    // map: the dots along one side of the shadow map
    const [fine, plain] = [2048, 1024],
      still = true,
      lite = true;
    this.steps = [
      { dpr: 2, map: fine },
      { dpr: 1.5, map: fine },
      { dpr: 1.5, map: plain },
      { dpr: 1.25, map: plain },
      { dpr: 1, map: plain },
      { dpr: 1, map: plain, still },
      { dpr: 1, map: plain, still, lite },
      { dpr: 1, map: plain, still, lite, slow: true },
    ];
    // the step it starts at, and the highest it climbs to by itself
    [this.first, this.best] = phone ? [3, 2] : [1, 0];
    this.#begin('auto', this.first);
  }
  #begin(mode, i) {
    Object.assign(this, { mode, i, due: null, base: null, fell: false, done: false, good: 0 });
    this.#clear();
  }
  #clear() {
    this.sum = this.n = this.jams = 0;
    this.wait = SETTLE;
  }
  get q() {
    return this.steps[this.i];
  }
  // the choice of the visitor: "full" is the first step, and "light" the first one with coarser blocks
  set(mode) {
    this.#begin(mode, mode === 'full' ? 0 : mode === 'light' ? this.steps.findIndex(s => s.lite) : this.first);
    this.view.quality(this.q);
  }
  key(q) {
    return [Math.min(q.dpr, devicePixelRatio || 1), q.map, q.still, q.lite, q.slow].join();
  }
  // the nearest step in one direction that changes something, or -1
  next(way = 1, i = this.i) {
    let j = i + way;
    while (this.steps[j] && this.key(this.steps[j]) === this.key(this.steps[i])) j += way;
    return this.steps[j] ? j : -1;
  }
  go(i) {
    this.i = i;
    this.due = null;
    this.good = 0;
    this.#clear();
    this.view.quality(this.q);
  }
  // nothing changes on the way into a city or while its blocks come up
  get #free() {
    const { travelling, level } = this.view;
    return !travelling && !level?.rising;
  }
  // a step down waits for nothing but the graphics chip, and until that has drawn all it was given it gets no new picture
  get waits() {
    return this.due !== null && this.due > this.i && this.#free;
  }
  // the view calls this when no pictures follow each other
  rest() {
    if (this.due !== null && this.#free && this.view.idle) this.go(this.due);
  }
  // and this for each picture in a row. dt: seconds since the last one
  frame(dt) {
    if (this.waits) return this.rest();
    if (this.mode !== 'auto' || this.due !== null || this.wait-- > 0) return;
    this.sum += dt;
    this.n++;
    const j = this.next();
    if (dt > LATE && ++this.jams >= JAMS && j > 0) {
      this.base = null;
      this.fell = true;
      this.due = Math.max(j, this.next(1, j));
      return;
    }
    if (this.sum < SPAN) return;
    const ms = (this.ms = (this.sum / this.n) * 1000),
      { base } = this;
    this.#clear();
    this.wait = 0;
    if (base) {
      if (ms < base.ms * GAIN) this.base = null;
      else {
        // when nothing helped the pixels are not what is slow. It goes back once and stays there
        this.due = j > 0 ? j : base.i;
        if (j > 0) return;
        this.base = null;
        this.done = true;
        return;
      }
    }
    if (ms > POOR && j > 0 && !this.done) {
      this.base = { i: this.i, ms };
      this.fell = true;
      this.due = j;
      return;
    }
    this.good = ms < GOOD ? this.good + 1 : 0;
    const up = this.next(-1);
    if (this.good >= SPANS && !this.fell && up >= this.best) this.due = up;
  }
}
