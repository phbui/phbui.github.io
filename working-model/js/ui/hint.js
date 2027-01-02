// One ghost fingertip, once, after three idle seconds on the first visit. The first city's plate waves a few times, or until the first touch.
import { atlas } from '../model/atlas.js';
import { $, stored } from './dom.js';

const KEY = 'wm-hint',
  WAIT = 3000;
export class Hint {
  constructor(app) {
    this.app = app;
    document.addEventListener('pointerdown', () => this.stop(), { capture: true });
  }
  start() {
    const { app } = this,
      { view } = app,
      { id } = atlas.cities[0];
    if (this.over || app.calm || app.city || !view?.level) return;
    view.plates.wave(id);
    if (stored(KEY)) return;
    this.timer = setTimeout(() => {
      if (app.route.hash || this.over) return;
      const g = $('#ghost'),
        r = view.plates.box(id),
        s = $('#stage').getBoundingClientRect();
      g.style.left = `${r.left - s.left + r.width / 2}px`;
      g.style.top = `${r.top - s.top - 40}px`;
      g.classList.add('tap');
      stored(KEY, '1');
    }, WAIT);
  }
  stop() {
    if (this.over) return;
    this.over = true;
    clearTimeout(this.timer);
    $('#ghost').classList.remove('tap');
    this.app.view?.plates.wave(null);
  }
}
