// The loading animation of index.html: which of its three steps the page has reached, and how it ends. It moves by itself, so nothing here runs in between.
import { TIME } from '../data/tokens.js';
import { $ } from './dom.js';

export class Opening {
  constructor() {
    this.el = $('#opening');
  }
  // 1 is the page itself, 2 the scripts and 3 the table with everything on it. The first picture ends it
  step(n, text) {
    if (!this.el) return;
    this.el.dataset.step = n;
    $('#opening b').textContent = text;
  }
  // it leaves the page as well, because its layers take memory on a phone
  done() {
    this.el?.classList.add('gone');
    setTimeout(() => this.el?.remove(), TIME.sheet);
  }
  // the town stands still and says why. button: what the visitor can do about it
  fail(text, button) {
    this.el?.classList.add('failed');
    if (button) this.el?.append(button);
    this.step(0, text);
  }
}
