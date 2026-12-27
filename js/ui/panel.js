// The base of every panel. One panel is open at a time, and they never stack. A subclass gives the title, the body and the foot.
// Opening, closing and focus work the same way for all of them.
import { ACADEMIC } from '../data/site.js';
import { STYLES } from '../view/styles/index.js';

const CROSS = label =>
  `<button class="x" type="button" data-close aria-label="${label}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16"/></svg></button>`;

const LOOKS = STYLES.map(S => [
  S.id,
  `<i aria-hidden="true">${S.swatch.map(c => `<b style="background:${c}"></b>`).join('')}</i><span>${S.label}</span>`,
]);

const GRAB = '<button class="grab" type="button" aria-label="change the height of this sheet" aria-expanded="false"></button>';

export class Panel {
  static id = ''; // its name in the address, or the kind of address it answers
  static over = false; // true: it opens over any place, at its own address
  static host = '#panel'; // the element it fills
  static stop = 'mid'; // the height a phone's sheet opens at: peek, mid or full
  static model = false; // true: its body has switches for the model, which it can only show when the model is there
  constructor(app, el) {
    this.app = app;
    this.el = el;
  }
  // ---- what a subclass fills in. at is the address: { kind, town, place, work }
  title() {
    return '';
  }
  body() {
    return '';
  }
  foot() {
    return '';
  }
  mounted() {}
  close() {}

  // ---- one way to open and to take the focus
  open(at, { closable = true } = {}) {
    this.at = at;
    this.el.innerHTML = this.html(at, closable);
    this.el.setAttribute('aria-label', this.constructor.id);
    this.mounted(at);
  }
  // the model or the width of the screen has changed while the panel was open. Its body is drawn once more, and the focus and the scroll stay where they are
  refresh() {
    const s = this.find('.scroll'),
      { scrollTop } = s,
      had = s.contains(document.activeElement) && document.activeElement.outerHTML;
    s.innerHTML = this.body(this.at);
    this.mounted(this.at);
    s.scrollTop = scrollTop;
    if (had) [...s.querySelectorAll('button, a, input')].find(e => e.outerHTML === had)?.focus({ preventScroll: true });
  }
  html(at, closable) {
    const foot = this.foot(at);
    return `${GRAB}<div class="top"><h2 tabindex="-1">${this.title(at)}</h2>${closable ? this.cross() : ''}</div><div class="scroll">${this.body(at)}</div>${foot ? `<div class="foot">${foot}</div>` : ''}`;
  }
  focus() {
    this.find('h2')?.focus({ preventScroll: true });
  }

  // ---- small parts that several panels use
  find(s) {
    return this.el.querySelector(s);
  }
  all(s) {
    return [...this.el.querySelectorAll(s)];
  }
  cross(label = 'close') {
    return CROSS(label);
  }
  link([text, url]) {
    return `<a href="${url}"${url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
  }
  academic() {
    return this.link(['academic page', ACADEMIC]);
  }
  // rows that lead somewhere: [address, words]
  rows(list) {
    return list.map(([to, text]) => `<button type="button" data-item="${to}">${text}</button>`).join('');
  }
  // a group of buttons of which one is chosen. data: the name of the attribute that holds a button's value
  choice(data, list, chosen) {
    return list
      .map(([v, html]) => `<button type="button" data-${data}="${v}" aria-pressed="${v === chosen}">${html}</button>`)
      .join('');
  }
  onChoice(data, act) {
    for (const b of this.all(`[data-${data}]`))
      b.addEventListener('click', () => {
        this.mark(data, b.dataset[data]);
        act(b.dataset[data]);
      });
  }
  mark(data, value) {
    for (const b of this.all(`[data-${data}]`)) b.setAttribute('aria-pressed', b.dataset[data] === value);
  }
  // the chooser of looks. onLooks() makes it work
  looks() {
    return `<h3 class="g">how it looks</h3><div class="looks" role="group" aria-label="how it looks">${this.choice('look', LOOKS, this.app.style)}</div>`;
  }
  onLooks() {
    this.onChoice('look', id => this.app.setStyle(id));
  }
  toggle(name, text, on) {
    return `<button type="button" class="switch" role="switch" data-set="${name}" aria-checked="${on}"><span>${text}</span><i></i></button>`;
  }
  onToggle(name, act) {
    const b = this.find(`[data-set="${name}"]`);
    b?.addEventListener('click', () => {
      const on = b.getAttribute('aria-checked') !== 'true';
      if (b.hasAttribute('role')) b.setAttribute('aria-checked', on);
      act(on);
    });
  }
}
