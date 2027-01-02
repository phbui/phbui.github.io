import { atlas } from '../../model/atlas.js';
import { Panel } from '../panel.js';

const HOME = { to: '', text: 'back to the map', name: 'back to the map' };
const paragraphs = (list = []) => list.map(t => `<p>${t}</p>`).join('');
// one work
export class CardPanel extends Panel {
  static id = 'card';
  static model = true;
  title({ work }) {
    return work.label;
  }
  body(at) {
    const { work: w, place, town } = at;
    if (w.uses) return this.#uses(w);
    const live = town === w.home && w.toggle && this.app.view && !this.app.plain;
    return `<p class="lead">${w.line}</p><p class="meta">${w.when} ${place.where}</p>
      ${paragraphs(w.body)}${w.with ? `<p>with ${w.with}.</p>` : ''}${live ? this.#switch(w) : ''}
      ${w.links.length ? `<p class="links">${w.links.map(this.link).join('')}</p>` : ''}<p class="small">${w.official}</p>${this.#also(at)}`;
  }
  // a work that explains what it is good for. The words are fixed, and nothing is added to them
  #uses(w) {
    return `<div class="lab"><p class="lead">${w.line}</p>${paragraphs(w.body)}<h3>what it is good for</h3><ul>${w.uses.map(t => `<li>${t}</li>`).join('')}</ul><p class="small">${w.small}</p></div>`;
  }
  // a toy that can be switched on and off, or set going once
  #switch({ id, toggle: { on, live } }) {
    return live
      ? this.toggle('toy', on, this.app.on.has(id))
      : `<button type="button" class="switch" data-set="toy"><span>${on}</span></button>`;
  }
  #also({ work, place, town }) {
    const other = work.towns.filter(t => t !== town).map(t => [t.pathOf(work), t.plate]),
      here = place.precision === 'none' ? [] : place.works.filter(w => w !== work).map(w => [town.pathOf(w), w.label]),
      part = (name, list) => (list.length ? `<h3>${name}</h3>${this.rows(list)}` : '');
    return other.length || here.length
      ? `<div class="also">${part('also on another table', other)}${part('also here', here)}</div>`
      : '';
  }
  foot(at) {
    const { work: w } = at,
      { to, text, name } = this.#next(at),
      play = `<button type="button" class="btn main" data-scene>${this.app.played ? 'play it again' : 'play the scene'}</button>`;
    return `${w.scene ? play : ''}<button type="button" class="btn${w.scene ? '' : ' main'}" data-item="${to}" aria-label="${name}">${text}</button>`;
  }
  // the next stop of the tour, or the next work of the same town. The button is short, and its spoken name says where it leads
  #next({ work, town }) {
    const { tour } = atlas,
      stop = town === work.home ? tour.indexOf(work) : -1;
    if (stop >= 0) {
      const n = tour[stop + 1];
      return n ? { to: n.path, text: 'next stop', name: `next stop: ${n.label}, ${n.home.plate}` } : HOME;
    }
    const list = town.works,
      w = list[(list.indexOf(work) + 1) % list.length];
    return w === work ? HOME : { to: town.pathOf(w), text: 'next one', name: `${town.next}: ${w.label}` };
  }
  mounted({ work }) {
    this.onToggle('toy', on => this.app.switchToy(work, on));
  }
}
