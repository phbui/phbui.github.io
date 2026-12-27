// A phone may take the graphics chip away from a page and give it back later. Then every buffer, picture and program is gone from the chip. three.js sends all of them again when they are drawn, because each one still has its numbers in memory. So the page only has to stop, wait and draw.
// It says that the model is lost when the chip is not back after WAIT with the page in view, or is taken away for the third time.
const WAIT = 8000,
  MOST = 2;

export class Revival {
  constructor(view) {
    this.view = view;
    this.times = 0;
    view.canvas.addEventListener('webglcontextlost', e => {
      if (view.closed) return;
      e.preventDefault(); // or the browser never gives it back
      view.lost = true;
      this.times++;
      this.#wait();
    });
    view.canvas.addEventListener('webglcontextrestored', () => this.#back());
    document.addEventListener('visibilitychange', () => view.lost && this.#wait());
  }
  // the time starts anew whenever the page comes into view, and none runs while nobody looks
  #wait() {
    clearTimeout(this.timer);
    if (this.view.closed) return;
    if (this.times > MOST) this.#give();
    else if (!document.hidden) this.timer = setTimeout(() => this.#give(), WAIT);
  }
  // whoever hears this closes the view, and then nothing here answers any more
  #give() {
    this.view.say('lost');
  }
  #back() {
    const { view } = this;
    if (view.closed) return;
    clearTimeout(this.timer);
    view.revive();
  }
}
