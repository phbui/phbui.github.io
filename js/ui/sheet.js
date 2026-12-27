// The bottom sheet of a phone. It rests at one of three heights. A finger pulls it, a tap on the bar steps through the heights, and a pull below the lowest one closes it.
import { SIZE } from '../data/tokens.js';
import { clamp } from '../core/math.js';

const STOPS = ['peek', 'mid', 'full'],
  { peek, mid, top } = SIZE.stops,
  SLOP = 6, // pixels a finger may move and still tap
  FLICK = 0.5; // pixels in a millisecond
export const heightOf = stop => ({ peek, mid: Math.min((mid[0] / 100) * innerHeight, mid[1]), full: innerHeight - top })[stop];

export class Sheet {
  // moved: it rests at another height. away: it was pulled out of the picture
  constructor(el, { moved, away }) {
    Object.assign(this, { el, moved, away, stop: null });
    el.addEventListener('pointerdown', e => this.#down(e));
    el.addEventListener('pointermove', e => this.#move(e));
    for (const t of ['pointerup', 'pointercancel']) el.addEventListener(t, e => this.#up(e));
    // a pull ends with a click as well, which is no tap. One from the keyboard has no finger, and its detail is 0
    el.addEventListener('click', e => e.target.closest('.grab') && (e.detail === 0 || !this.pulled) && this.#cycle());
  }
  // a new panel. null: the panel is a column and has no heights
  open(stop) {
    this.el.classList.remove('glide');
    this.#rest(stop);
  }
  #rest(stop) {
    this.stop = stop;
    this.el.style.height = '';
    if (stop) this.el.dataset.stop = stop;
    else delete this.el.dataset.stop;
    this.el.querySelector('.grab')?.setAttribute('aria-expanded', stop === 'full');
  }
  #glide(stop) {
    this.el.classList.add('glide');
    this.#rest(stop);
    this.moved();
  }
  #cycle() {
    this.#glide({ peek: 'mid', mid: 'full', full: 'peek' }[this.stop]);
  }
  #down(e) {
    this.pulled = false;
    if (!this.stop || e.button || !e.target.closest('.grab, .top') || e.target.closest('.x')) return;
    this.from = { y: e.clientY, t: e.timeStamp, h: this.el.offsetHeight };
  }
  #move(e) {
    const { from, el } = this;
    if (!from) return;
    const dy = e.clientY - from.y;
    if (!this.pulled) {
      if (Math.abs(dy) < SLOP) return;
      this.pulled = true;
      el.setPointerCapture(e.pointerId);
      el.classList.add('held');
    }
    el.style.height = `${clamp(from.h - dy, 0, heightOf('full'))}px`;
  }
  #up(e) {
    const { from, el } = this;
    this.from = null;
    if (!from || !this.pulled) return;
    const h = el.offsetHeight,
      speed = (from.y - e.clientY) / Math.max(1, e.timeStamp - from.t);
    el.classList.remove('held');
    el.classList.add('glide');
    void el.offsetHeight; // the glide starts from where the finger left it
    const flick = Math.abs(speed) > FLICK,
      way = Math.sign(speed);
    if (h < peek * 0.7 || (flick && way < 0 && h < peek)) return this.away();
    // a flick goes to the next height that way, and a slow pull to the nearest
    const next = STOPS.filter(s => (heightOf(s) - h) * way > 0),
      near = [...(flick && next.length ? next : STOPS)].sort((a, b) => Math.abs(heightOf(a) - h) - Math.abs(heightOf(b) - h))[0];
    this.#glide(near);
  }
}
