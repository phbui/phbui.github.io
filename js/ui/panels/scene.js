import { Panel } from '../panel.js';

const GROUP = 4; // words that appear together
const button = (k, text, more = '') => `<button type="button" class="btn${more}" data-s="${k}">${text}</button>`;
// The dialog. The words come in small groups, and "next" never waits for them. The reply changes the mood and never a fact.
export class ScenePanel extends Panel {
  static id = 'scene';
  static host = '#talk';
  html() {
    return `${this.cross('skip the scene')}<div class="said"><p class="sr" aria-live="polite" aria-atomic="true"></p><p class="who"></p><p class="words" aria-hidden="true"></p><div class="reply"></div></div><div class="foot">${button('back', 'back')}${button('replay', 'replay')}${button('next', 'next', ' main')}</div>`;
  }
  mounted({ work }) {
    this.work = work;
    const act = { next: () => this.go(1), back: () => this.go(-1), replay: () => this.start() };
    this.find('.foot').addEventListener('click', e => act[e.target.dataset.s]?.());
    this.find('.said').addEventListener('click', e => e.target.closest('button') || this.go(1));
    this.start();
  }
  // the dialog goes on where it is
  refresh() {}
  focus() {
    this.find('[data-s=next]').focus({ preventScroll: true });
  }
  #beat(name, who) {
    this.app.view?.beat(this.work.id, name, who);
  }
  // the first box is the title, and "next" already works
  start() {
    this.i = -1;
    this.pick = null;
    this.#beat('start');
    this.#show({ who: this.work.scene.title, say: 'the characters are made up. tap to start.' });
  }
  go(d) {
    const { boxes } = this.work.scene,
      n = this.i + d;
    if (d > 0 && boxes[this.i]?.reply && this.pick === null) return;
    if (n < 0) return;
    if (n >= boxes.length) {
      this.app.played = true;
      this.app.back();
      return;
    }
    this.i = n;
    if (d < 0 && boxes[n].reply) this.pick = null;
    const b = boxes[n].either?.[this.pick ?? 0] ?? boxes[n];
    this.#show(b);
    this.#beat(d > 0 ? b.beat : 'wait', b.who);
  }
  #show({ who, say, fact, reply }) {
    const { i } = this,
      all = this.work.scene.boxes.length,
      last = i === all - 1,
      wait = !!reply && this.pick === null,
      asked = this.find('.reply'),
      key = k => this.find(`[data-s=${k}]`);
    this.find('.who').innerHTML =
      `${who}${fact ? '<span class="true">true</span>' : ''}${i < 0 ? '' : `<span class="count" aria-hidden="true">${i + 1} of ${all}</span>`}`;
    this.find('.sr').textContent = say;
    this.#say(say);
    asked.innerHTML = wait ? reply.map(([t, v]) => `<button type="button" class="btn" data-r="${v}">${t}</button>`).join('') : '';
    for (const o of this.all('[data-r]'))
      o.addEventListener('click', () => {
        this.pick = +o.dataset.r;
        this.go(1);
        this.focus();
      });
    key('next').hidden = wait;
    key('next').textContent = last ? 'close the case' : 'next';
    key('back').hidden = last;
    key('back').disabled = i < 1;
    key('replay').hidden = !last;
    if (wait) asked.querySelector('button').focus({ preventScroll: true });
    this.app.resized();
  }
  #say(text) {
    const words = text.split(' '),
      groups = Array.from({ length: Math.ceil(words.length / GROUP) }, (_, n) => words.slice(n * GROUP, (n + 1) * GROUP).join(' '));
    this.find('.words').replaceChildren(
      ...groups.flatMap((t, n) => {
        const s = document.createElement('span');
        s.style.setProperty('--i', n);
        s.textContent = t;
        return n ? [' ', s] : [s];
      }),
    );
  }
}
