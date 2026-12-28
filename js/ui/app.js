// The app joins the address, the panels and the model. Text and panels work first. The world loads after them and may never arrive.
import { SITE } from '../data/site.js';
import { SIZE, TIME } from '../data/tokens.js';
import { atlas } from '../model/atlas.js';
import { STYLES, styleClass } from '../view/styles/index.js';
import { $, hasWebGL, isLow, isWide, pageColour, query, stored } from './dom.js';
import { Hint } from './hint.js';
import { Opening } from './opening.js';
import { PANELS } from './panels/index.js';
import { Route } from './route.js';
import { Sheet, heightOf } from './sheet.js';

const body = document.body,
  LOOK = 'wm-look',
  MOTION = 'wm-motion', // what the visitor chose, on or off. index.html reads it
  MAP = $('#stage').getAttribute('aria-label'), // what a screen reader calls the model on the world
  SLACK = 120; // pixels
const wait = ms => new Promise(r => setTimeout(r, ms));

export class App {
  calm = document.documentElement.dataset.motion !== 'on'; // index.html has read the choice of the visitor and the setting of the device
  plain = false; // the visitor asked for the list with no model
  quality = 'auto';
  view = null;
  town = null; // the city or shelf we are in
  on = new Set(); // toys that are switched on
  seen = new Set(); // addresses and cities already visited
  constructor() {
    this.el = $('#panel');
    this.style = styleClass(document.documentElement.dataset.style).id;
    this.panels = Object.fromEntries(PANELS.map(P => [P.id, new P(this, $(P.host))]));
    this.sheet = new Sheet(this.el, { moved: () => this.resized(), away: () => this.back() });
    this.hint = new Hint(this);
    this.opening = new Opening();
    this.wide = isWide();
    body.classList.toggle('calm', this.calm);
    this.#paint();
    document.addEventListener('click', e => this.#click(e));
    addEventListener('motion', () => this.#chosen()); // the answer to the question of index.html
    document.addEventListener('keydown', e => this.#key(e));
    addEventListener('resize', () => {
      if (this.wide === isWide()) return;
      this.wide = !this.wide;
      this.#apply(true);
    });
    const over = PANELS.filter(P => P.over).map(P => P.id);
    this.route = new Route(over, () => this.#apply());
    this.route.begin();
    if (this.route.at.over) this.town = this.route.under; // a reload under a panel comes back to the same city
    this.#apply();
    this.#load();
  }
  // the city we are in, or null on the world and at the shelf, which stands on the world
  get city() {
    return this.town?.mapped ? this.town : null;
  }
  get level() {
    return this.city?.id ?? 'world';
  }

  // ---- moving between addresses
  go(hash) {
    // on a desktop the list of a city is always there, unless another panel covers it
    if (this.wide && hash === 'list') {
      this.search = true;
      if (this.panel === this.panels.list) return this.#toSearch();
      if (this.city) return this.home();
    }
    this.whole = true;
    if (hash !== this.route.hash) this.route.go(hash);
    else if (this.view?.away && !this.view.travelling) this.#rest(this.view);
  }
  back() {
    this.route.back();
  }
  // the opening view, or the whole table when the visitor asked for all of it
  #rest(v) {
    if (this.all) v.goHome();
    else if (v.still !== 'first') v.goFirst();
    else v.offset();
    this.all = false;
  }
  // the table of the city we are in, or the map
  home() {
    this.go(this.city?.id ?? '');
  }
  // one level up: from a thing or a close view to the opening view of the board, and from there or from the whole board to the world
  up() {
    if (!this.city || !this.deep) return this.go('');
    this.home();
  }
  get deep() {
    return this.name !== 'home' || !!(this.view?.away && this.view.still !== 'first');
  }
  #toSearch() {
    if (this.search) this.panels.list.focusSearch();
    this.search = false;
  }
  // again: the address is the same, and the width of the screen or the model has changed
  #apply(again) {
    const { at } = this.route,
      was = this.at;
    if (!again && was?.hash === at.hash) return;
    const atHome = at.kind === 'world' || at.kind === 'city',
      name = atHome ? 'home' : at.kind;
    this.at = at;
    if (!at.over) this.town = at.town;
    if (this.name === 'scene' && !again) this.#leaveScene(was);
    this.name = name;
    body.classList.toggle('open', !atHome);
    body.classList.toggle('home', atHome);
    body.classList.toggle('scene', name === 'scene');
    body.classList.toggle('in-city', !!this.city);
    body.classList.toggle('on-shelf', !!this.town && !this.city);
    for (const p in this.panels) body.classList.toggle(`p-${p}`, p === name);
    this.#words();
    this.#open(at, atHome, again);
    if (was && !again) this.#focus(at, atHome);
    if (at.work && name === 'card') {
      this.opened = at.town;
      this.last = at.hash;
      this.seen.add(at.hash);
    }
    if (at.town) this.seen.add(at.town.id);
    this.view?.plates.seen(this.seen);
    document.title = at.work
      ? `${at.work.name}, by phi bui`
      : at.town
        ? `${at.town.plate}, by phi bui`
        : `${SITE.name}: the working model`;
    this.#insets();
    this.#move(was);
  }
  // on a desktop the cities fill the column at the world, and the list in a city. On a phone home has no panel
  #open(at, atHome, again) {
    const { list, card, scene, cities } = this.panels,
      old = this.panel,
      now = (this.panel = atHome ? (this.wide ? (at.town ? list : cities) : null) : this.panels[at.kind]);
    // the words fade in when one panel takes the place of another, and the sheet stays where it is
    const same = !!old && old.el === now?.el;
    this.el.classList.toggle('swap', same);
    // beside a scene the column keeps the plain card
    if (now === scene && this.wide) card.open(at, { closable: false });
    if (again && now === old) now?.refresh();
    else now?.open(at, { closable: !atHome });
    if (now && now !== scene) this.sheet.open(this.wide ? null : same && this.sheet.stop ? this.sheet.stop : now.constructor.stop);
    // what has slid away is empty again
    setTimeout(() => {
      for (const p of [list, scene]) if (this.panel?.el !== p.el && !(this.wide && p === list)) p.el.innerHTML = '';
    }, TIME.back);
  }
  #focus(at, atHome) {
    if (this.search) return this.#toSearch();
    if (!atHome) return this.panel.focus();
    const row = id => this.panel.find(`[data-item="${id}"]`),
      back = this.wide ? (row(this.last) ?? row(this.last?.split('/')[0])) : at.town ? $('#up') : $('#bar button');
    back?.focus({ preventScroll: true });
  }
  #leaveScene({ work }) {
    const v = this.view;
    if (!v) return;
    v.beat(work.id, null);
    v.leaveScene();
    if (this.on.has(work.id)) v.toggle(work.id, true);
  }
  // the line under the name
  #words() {
    const { city } = this,
      plain = this.plain || (!this.view && body.classList.contains('nogl')),
      deep = !!city && this.deep;
    // close to a thing the button at the top leads to the board, and says so with the name of the city
    $('#whole').textContent = city ? 'whole board' : 'back to the start';
    $('#up span').textContent = deep ? city.plate : 'world';
    $('#where').textContent = city && !deep ? city.plate : '';
    $('#stage').setAttribute('aria-label', city ? `a model of ${city.plate}. every work on it is also in the list.` : MAP);
    $('#line').textContent = plain ? SITE.plain : city ? `${city.count} in ${city.plate}. tap a plate.` : SITE.world;
  }

  // ---- the camera follows the address. The text is already there when it leaves
  async #move(was) {
    const { view: v, at, level, travel } = this;
    if (!v?.level || this.plain) return;
    const turn = (this.turn = (this.turn || 0) + 1);
    v.setHomeInsets(this.#homeInsets());
    if (travel.here !== level || travel.busy) {
      let there = false;
      try {
        there = await travel.to(level, at.work?.id ?? at.place?.id);
      } catch (e) {
        console.error(e);
        return this.#lose();
      }
      if (turn !== this.turn) return;
      if (!there) return this.#astray();
      this.#going(null);
      this.#insets();
    }
    this.#face(at, v, was);
  }
  // a file did not come, so the camera is not where the address says. The address goes back to what the picture shows, but not while the visitor reads a panel
  #astray() {
    const { here } = this.travel;
    if (!here) this.#lose();
    else if (this.name === 'home') this.route.go(here === 'world' ? '' : here);
  }
  #face(at, v, was) {
    // closing a list or the settings leaves the view under them as it was. A tap that names a city shows all of it
    const stay = was?.over && !this.whole;
    this.whole = false;
    if (at.kind === 'scene') return v.sceneView(v.pieceFor(at.work.id));
    if (at.kind === 'card' || at.kind === 'place') {
      const p = !at.town.mapped
        ? v.placeOf(at.town.id)
        : at.kind === 'card'
          ? v.pieceFor(at.work.id)
          : (v.placeOf(at.place.id) ?? v.pieceFor(at.place.works[0].id));
      return p && v.goTo(p);
    }
    if (at.kind !== 'world' && at.kind !== 'city') return v.select(null);
    if ((v.selected !== null || v.away) && !stay) this.#rest(v);
    else v.offset();
    this.then?.();
    this.then = null;
    if (at.kind === 'world') this.opened = null;
    // a small table holds one work, so it opens at once
    else if (at.town.kind === 'plinth' && at.town.works.length && this.opened !== at.town) {
      this.opened = at.town;
      this.route.go(at.town.pathOf(at.town.works[0]));
    }
  }
  // a line of text over the table when a city or the map is late. ms: how long it stays, or until the next one
  #going(id, text, ms) {
    const g = $('#going');
    clearTimeout(this.line);
    g.hidden = !id;
    if (id) g.innerHTML = `<b>${atlas.city(id)?.plate ?? 'world'}</b><span>${text}</span>`;
    if (ms) this.line = setTimeout(() => this.#going(null), ms);
  }
  // the sheet or the words of a scene have another height, so the thing they talk about moves to the middle of what is free
  resized() {
    const v = this.view,
      old = v?.insets.b;
    this.#insets();
    if (v?.level && !v.travelling && old !== v.insets.b) v.offset();
  }
  #height(s) {
    return $(s).offsetHeight;
  }
  // how much of the picture the header and the sheet cover
  #insets() {
    const { name, wide } = this,
      t = wide ? 0 : this.#height('#head');
    let b = 0;
    if (name === 'scene') b = isLow() ? 0 : this.#height('#talk') + (wide ? this.#edge() : 0);
    else if (!wide) b = name === 'home' ? this.#height('#bar') : Math.min(heightOf(this.sheet.stop), heightOf('mid'));
    this.view?.setInsets({ t, b });
  }
  // how far a floating sheet stands from the edge
  #edge() {
    return innerHeight - $('#talk').offsetTop - $('#talk').offsetHeight;
  }
  // the same for the first view, with the view buttons
  #homeInsets() {
    const under = $('#look').offsetHeight || SIZE.tap,
      gap = SIZE.space[2];
    if (this.wide) return { t: 0, b: isLow() ? under + gap * 2 : 0 };
    const c = body.className;
    body.classList.remove('open', 'away');
    const r = { t: this.#height('#head'), b: this.#height('#bar') + SIZE.tap + SIZE.space[3] + gap };
    body.className = c;
    return r;
  }

  // ---- input that is not on the table
  #click(e) {
    const t = e.target.closest('button,a');
    if (!t) return;
    const { item, close, scene, go, tool } = t.dataset;
    if (item !== undefined) this.go(item);
    else if (close !== undefined) this.back();
    else if (scene !== undefined) this.go(`${this.route.hash}/scene`);
    else if (go === 'tour') this.go(atlas.tour[0].path);
    else if (go !== undefined) this.go(go);
    else if (tool) this.#tool(tool);
  }
  #tool(name) {
    if (name === 'up') return this.up(); // it needs no model
    const v = this.view;
    if (!v?.level) return;
    const next = () => STYLES[(STYLES.indexOf(styleClass(this.style)) + 1) % STYLES.length].id;
    ({
      home: () => {
        if (this.name === 'home') return v.goHome();
        this.all = true;
        this.home();
      },
      in: () => v.step(1),
      out: () => v.step(-1),
      turn: () => this.#turn(1),
      back: () => this.#turn(-1),
      look: () => this.setStyle(next()),
      pause: () => this.pause(!v.paused),
    })[name]();
  }
  // on a phone the button is under "more", which goes away first
  #turn(way) {
    const { view: v } = this;
    if (this.name !== 'more' || this.wide) return v.turn(way);
    this.then = () => v.turn(way);
    this.back();
  }
  #key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const typing = e.target.matches?.('input'),
      k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (k === 'Escape') {
      if (typing && e.target.value) return;
      if (this.name === 'home' && this.deep) this.up();
      else if (this.route.hash) {
        e.preventDefault();
        this.back();
      }
      return;
    }
    if (typing) return;
    const arrow = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[k];
    if (this.name === 'scene') {
      if (arrow?.[0]) this.panels.scene.go(arrow[0]);
    } else if (k === 'm') this.go('');
    else if (!this.view) return;
    else if (arrow) {
      if (e.target.closest?.('#panel')) return;
      e.preventDefault();
      this.view.nudge(...arrow);
    } else {
      const tool = { '+': 'in', '=': 'in', '-': 'out', q: 'back', e: 'turn', h: 'home' }[k];
      if (tool) this.#tool(tool);
    }
  }
  // a tap on the table: a city, a plate with one work, a plate with several, or a folded plate. The picture says which level it was on, because the address may be ahead of it
  #tap(id) {
    const v = this.view,
      { steady, city } = v.level;
    if (steady) return this.go(id);
    if (id === 'plate') return this.go(`${city.id}/about`);
    const p = v.placeOf(id);
    if (!p) return;
    if (p.folds) return v.open(p);
    const [work] = p.works,
      alone = p.works.length === 1 && !(p.pin && v.pieceFor(work) !== p);
    this.go(`${city.id}/${alone ? work : id}`);
  }

  // ---- settings
  pause(on) {
    this.view?.pause(on);
    $('#tools [data-tool=pause]').setAttribute('aria-pressed', on);
    this.panels.more.find('[data-set=pause]')?.setAttribute('aria-checked', on);
  }
  setCalm(on) {
    this.calm = on;
    stored(MOTION, on ? 'off' : 'on');
    document.documentElement.dataset.motion = on ? 'off' : 'on';
    body.classList.toggle('calm', on);
    if (this.view) this.view.reduced = on;
    this.pause(on);
  }
  // the answer may come while the first table is on its way in. That trip ends in the way it began
  async #chosen() {
    const calm = document.documentElement.dataset.motion !== 'on';
    this.calm = calm;
    while (this.view && !this.view.closed && (!this.view.shown || this.travel.busy)) await wait(60);
    this.setCalm(calm);
    if (!calm) this.hint.start();
  }
  setPlain(on) {
    this.plain = on;
    $('#still').hidden = !on;
    body.classList.toggle('nogl', on);
    this.#words();
    if (this.view) {
      this.view.off = on;
      this.view.dirty = true;
    }
    if (on) this.go('list');
    else this.#move();
  }
  setQuality(q) {
    this.quality = q;
    this.view?.ladder.set(q);
  }
  switchToy(work, on) {
    if (work.toggle.live) this.on[on ? 'add' : 'delete'](work.id);
    this.view?.toggle(work.id, on);
  }
  // a city starts with its toys off, so the ones that are on here go on again
  #toys(v) {
    for (const id of this.on) v.toggle(id, true, false);
  }
  // ?style= or ?look= wins, then the look chosen last time. Choosing one here changes both
  setStyle(id) {
    this.style = styleClass(id).id;
    stored(LOOK, this.style);
    const q = new URLSearchParams(location.search);
    for (const k of ['style', 'look']) if (q.has(k)) q.set(k, this.style);
    if (q.size) history.replaceState(history.state, '', `${location.pathname}?${q}${location.hash}`);
    this.panel?.mark('look', this.style);
    // the page and the table change together
    if (this.view) this.view.setStyle(this.style).then(() => this.style === styleClass(id).id && this.#paint());
    else this.#paint();
  }
  #paint() {
    document.documentElement.dataset.style = this.style;
    $('#look').textContent = styleClass(this.style).label;
    $('meta[name=theme-color]').content = pageColour('paper');
  }

  // ---- the model
  async #load() {
    await new Promise(r => requestAnimationFrame(() => setTimeout(r, 30)));
    try {
      if (query.has('nogl') || !window.WebGL2RenderingContext) throw new Error('no webgl2');
      const font = Promise.race([document.fonts.load('600 44px "Public Sans"').catch(() => {}), wait(1500)]),
        [{ View }, { Travel, wasOpening }] = await Promise.all([import('../view/view.js'), import('../view/travel.js'), font]);
      await wait(0); // a finger may come between the reading of the scripts and the start of the model
      if (wasOpening()) throw new Error('the last visit stopped while a city was opening');
      const v = new View($('#stage'), $('#gl'), $('#flags'), {
        reduced: this.calm,
        style: this.style,
        insets: this.#homeInsets(),
      });
      this.view = v;
      this.travel = new Travel(v);
      if (this.quality !== 'auto') v.ladder.set(this.quality); // it was chosen while the page loaded
      this.opening.step(2, `laying out ${this.city?.plate ?? 'the map'}.`);
      v.buttons = () => this.#boxes('#left', '#tools', '#badge', '#stats');
      v.corner = () => this.#boxes('#badge')[0];
      this.pause(v.paused);
      this.#listen(v);
      if (this.city) $('#still').hidden = true;
      await this.travel.begin(this.level);
      this.opening.step(3, 'turning on the lights.');
      body.dataset.level = this.level;
      v.start();
    } catch (err) {
      console.info('model not shown:', err.message);
      this.#noModel();
      if (hasWebGL()) this.opening.fail('the map did not load. try again, or read everything in the list.', this.#again('try again'));
      else this.opening.fail('the 3d map does not run here. everything is in the list.');
      if (this.wide || this.name !== 'home') return;
      this.go('list');
      this.sheet.open('mid'); // so the line above it can be read
    }
  }
  // the parts of the picture that some elements cover, such as the view buttons. A hidden one has no size and covers nothing
  #boxes(...names) {
    const s = $('#stage').getBoundingClientRect();
    return names
      .map(q => $(q).getBoundingClientRect())
      .filter(r => r.width)
      .map(r => [r.left - s.left, r.top - s.top, r.right - s.left, r.bottom - s.top]);
  }
  #noModel() {
    this.sizes?.disconnect();
    this.travel?.close();
    this.view?.close();
    this.view = null;
    this.#going(null);
    $('#still').hidden = false;
    body.classList.add('nogl');
    body.classList.remove('loading', 'live');
    this.#words();
    this.#apply(true);
  }
  // the model was there and is gone
  #lose() {
    if (!this.view) return; // it is said already
    this.#noModel();
    $('#stage').append(this.#again('rebuild the table'));
  }
  #again(textContent) {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'btn main rebuild', textContent });
    b.onclick = () => location.reload();
    return b;
  }
  #listen(v) {
    const on = (t, f) => v.addEventListener(t, e => f(e.detail));
    on('shown', () => this.#shown(v));
    on('go', id => this.#tap(id));
    on('level', id => {
      body.dataset.level = id;
      this.#toys(v);
    });
    on('out', () => this.city && this.go(''));
    on('slow', id => {
      if (id !== 'world' && !this.wide && this.name === 'home') this.go('list');
      this.#going(id, 'slow connection. it opens when it gets here.');
    });
    on('missing', id =>
      this.#going(
        id,
        id === 'world' ? 'the map did not load. try again, or read everything in the list.' : 'that table did not load. its works are in the list.',
        5000,
      ),
    );
    on('away', a => {
      body.classList.toggle('away', !!a);
      this.#words();
    });
    on('input', () => this.hint.stop());
    on('advance', () => this.panels.scene.go(1));
    on('hot', id => {
      for (const b of this.el.querySelectorAll('.item'))
        b.classList.toggle('hot', !!id && b.dataset.item === (this.city ? `${this.level}/${id}` : id));
    });
    on('lost', () => this.#lose());
    this.sizes = new ResizeObserver(() => {
      // a phone's address bar comes and goes. The picture waits for a change that matters
      if (!this.wide && innerWidth === this.drawnW && Math.abs(innerHeight - this.drawnH) <= SLACK) return;
      Object.assign(this, { drawnW: innerWidth, drawnH: innerHeight });
      v.setHomeInsets(this.#homeInsets());
      this.#insets();
      v.resize();
      if (this.name === 'scene') this.#move(); // how high a scene stands in the picture depends on the shape of the screen
    });
    this.sizes.observe($('#stage'));
    // a row of the list points at its plate
    this.el.addEventListener('pointerover', e => {
      const row = e.target.closest('.item');
      if (!v.level) return;
      const [town, work] = row?.dataset.item.split('/') ?? [];
      v.point(!row ? null : v.level.id === town ? v.pieceFor(work)?.id : this.city ? null : town);
    });
    this.el.addEventListener('pointerleave', () => v.point(null));
    // a finger on a model asks for its files before it lifts
    const early = e => this.travel.here === 'world' && this.travel.fetch(e.target.closest('[data-id]')?.dataset.id);
    $('#flags').addEventListener('pointerdown', early, true);
    if (query.has('debug') || query.has('stats')) import('./stats.js').then(({ Stats }) => new Stats(this, v));
  }
  // the first picture: the lamp goes on and the little town leaves, then the plates come up, then the hint
  #shown(v) {
    const later = (ms, act) => setTimeout(act, this.calm ? 0 : ms);
    this.firstModel = performance.now();
    body.classList.remove('loading');
    body.classList.add('live');
    v.plates.seen(this.seen);
    if (this.panel?.constructor.model) this.panel.refresh();
    this.#toys(v);
    this.#insets();
    later(TIME.sheet, () => {
      v.lampOn();
      body.classList.add('lit');
      this.opening.done();
    });
    later(TIME.sheet + TIME.quick, () => {
      v.raise(this.calm);
      this.tapReady = performance.now();
      $('#still').hidden = true;
      if (!v.selected) v.hover(v.level.start);
    });
    // the visitor may have gone back while the city of the link was loading
    if (this.route.hash || this.travel.goal !== this.level) this.#move();
    else later(TIME.sheet * 4, () => this.hint.start());
  }
}
