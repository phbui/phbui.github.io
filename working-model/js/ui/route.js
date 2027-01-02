// Route: the address and the Back button. '' is the world, worcester a city, worcester/an-empty-lot a work and shelf the shelf.
// Back always goes one step up from where you are: the card closes, then the city, then the page.
import { atlas } from '../model/atlas.js';

// the names the first mockup used
const OLD = { 'crate-barge': 'list', 'say-hi': 'contact', plate: '' };
const WORLD = { hash: '', kind: 'world', town: null, place: null, work: null, over: false };

export class Route {
  // over: the panels that open over any place, such as the list. want: the address to be at after a step back that the browser has not answered yet, or null
  constructor(over, changed) {
    Object.assign(this, { over, changed, stack: [''], at: WORLD, want: null });
    addEventListener('popstate', e => this.#pop(e));
  }
  get hash() {
    return this.at.hash;
  }
  // the city or the shelf that a panel over it covers
  get under() {
    return this.parse(this.stack.at(-2) ?? '')?.town ?? null;
  }
  // an address as { hash, kind, town, place, work, over }, or null when it names nothing
  parse(raw) {
    let hash = raw.replace(/^\/+|\/+$/g, '');
    if (hash in OLD) hash = OLD[hash];
    if (!hash) return WORLD;
    if (this.over.includes(hash)) return { ...WORLD, hash, kind: hash, over: true };
    let [a, b, c] = hash.split('/');
    // the links of the first mockup named only the work
    const alone = atlas.work(a);
    if (alone) {
      [a, b, c] = [alone.home.id, a, b];
      hash = [a, b, c].filter(Boolean).join('/');
    }
    const town = atlas.town(a);
    // a link to a city that is part of a bigger board now still finds its work
    if (!town) return atlas.work(b) ? this.parse(atlas.work(b).path) : null;
    const at = o => ({ ...WORLD, hash, town, ...o });
    if (!b) return town.mapped ? at({ kind: 'city' }) : at({ kind: 'place', place: town.places[0] });
    const work = atlas.work(b);
    if (work && town.works.includes(work)) {
      if (c && !(c === 'scene' && work.scene)) return null;
      return at({ kind: c ? 'scene' : 'card', work, place: town.placeOf(work) });
    }
    if (!town.mapped || c) return null;
    if (b === 'about') return at({ kind: 'about' });
    if (town.place(b)) return at({ kind: 'place', place: town.place(b) });
    return work ? this.parse(work.path) : null;
  }
  #url(h) {
    return location.pathname + location.search + (h ? '#/' + h : '');
  }
  #put(how, stack) {
    history[how + 'State']({ stack }, '', this.#url(stack.at(-1)));
  }
  #read() {
    try {
      return this.parse(decodeURIComponent(location.hash.slice(1))) ?? WORLD;
    } catch {
      return WORLD;
    }
  }
  // every address on the way from the world to this one
  #parents({ hash }) {
    const p = hash.split('/');
    return hash ? ['', ...p.map((_, i) => p.slice(0, i + 1).join('/'))] : [''];
  }
  // a link straight to a work gets its city and the world behind it, so Back walks out the same way
  begin() {
    const at = this.#read(),
      old = history.state?.stack;
    if (old && old.at(-1) === at.hash) this.stack = old;
    else {
      this.stack = at.over ? ['', at.hash] : this.#parents(at);
      this.stack.forEach((_, i) => this.#put(i ? 'push' : 'replace', this.stack.slice(0, i + 1)));
    }
    this.at = at;
  }
  go(h) {
    const at = this.parse(h);
    if (!at) return;
    if (this.want !== null) {
      this.want = at.hash;
      return;
    }
    if (at.hash === this.hash) return;
    const old = this.stack,
      base = this.at.over ? old.slice(0, -1) : old,
      to = at.over ? [...base, at.hash] : this.#parents(at),
      n = to.length - old.length;
    if (n < 0) this.#step(n, at.hash);
    else {
      this.#lay(to, old.length - 1);
      this.changed();
    }
  }
  back() {
    if (this.want === null && this.stack.length > 1) this.#step(-1, this.stack.at(-2));
  }
  // one step at a time, because the stack is only right again when the browser has answered with a popstate
  #step(n, want) {
    this.want = want;
    history.go(n);
  }
  // writes the entries of a stack, from one depth on
  #lay(to, from) {
    for (let i = from; i < to.length; i++) this.#put(i === from ? 'replace' : 'push', to.slice(0, i + 1));
    this.#stand(to);
  }
  #stand(stack) {
    this.stack = stack;
    this.at = this.parse(stack.at(-1));
  }
  #pop(e) {
    const { want } = this;
    this.want = null;
    let s = e.state?.stack;
    // an address typed by hand, or an entry of an older page that names nothing now. It gets the entries behind it that a link gets
    if (!s || !this.parse(s.at(-1))) this.#lay(this.#parents(this.#read()), 0);
    else {
      if (s.length < this.stack.length && s.at(-1) !== this.stack[s.length - 1]) {
        s = this.stack.slice(0, s.length);
        this.#put('replace', s);
      }
      this.#stand(s);
    }
    if (want === null || !this.parse(want) || want === this.hash) this.changed();
    else this.go(want);
  }
}
