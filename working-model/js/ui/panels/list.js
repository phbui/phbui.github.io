import { KINDS } from '../../data/site.js';
import { atlas, things } from '../../model/atlas.js';
import { Panel } from '../panel.js';
import { cityRows } from './cities.js';

const NONE = 4; // the rank of a work that does not match
// every work, in groups, with a search across all cities
export class ListPanel extends Panel {
  static id = 'list';
  static over = true;
  static stop = 'full';
  by = 'city';
  q = '';
  scroll = 0;
  title() {
    return 'everything i made or did';
  }
  body() {
    const by = ['city', 'kind', 'year'].map(b => [b, b]);
    return `<input class="find" type="search" placeholder="search ${atlas.works.length} works, all cities" aria-label="search the list"><div class="by" role="group" aria-label="group the list">by${this.choice('by', by, this.by)}</div><div class="rows">${this.groupsHtml()}</div>`;
  }
  mounted() {
    if (this.was !== this.app.town) {
      this.scroll = 0;
      this.was = this.app.town;
    }
    const s = this.find('.scroll'),
      f = this.find('.find'),
      draw = () => (this.find('.rows').innerHTML = this.groupsHtml());
    f.value = this.q;
    s.scrollTop = this.scroll;
    s.addEventListener('scroll', () => (this.scroll = s.scrollTop), { passive: true });
    f.addEventListener('input', () => {
      this.q = f.value.trim().toLowerCase();
      draw();
    });
    f.addEventListener('keydown', e => e.key === 'Enter' && this.find('.item')?.click());
    this.onChoice('by', by => {
      this.by = by;
      draw();
    });
  }
  focusSearch() {
    this.find('.find')?.focus({ preventScroll: true });
  }

  groupsHtml() {
    const g = this.groups();
    if (!g.length) return '<p class="none">nothing by that name. try "robot" or "2024".</p>';
    // on a phone the list on the world starts with the cities, which stand in the column of a wide screen
    const first = this.by === 'city' && !this.q && !this.app.wide && !this.app.city ? cityRows() : '';
    return first + g
      .map(({ name, rows, town }) => {
        const head = town
            ? `<button type="button" data-item="${town.id}">${name}<small>${things(rows.length)}</small></button>`
            : name,
          row = ([w, t]) =>
            `<li><button type="button" class="item" data-item="${t.pathOf(w)}"><span>${w.label}</span><small>${town ? w.y || '' : t.plate}</small></button></li>`;
        return `<h3 class="g">${head}</h3><ul>${rows.map(row).join('')}</ul>`;
      })
      .join('');
  }
  // a row is a work in a town. Grouped by city, a work that stands in two cities has a row in both. Everywhere else it has one
  groups() {
    const rank = this.ranker(),
      here = this.app.town,
      hits = atlas.works.filter(w => rank(w) < NONE).sort((a, b) => rank(a) - rank(b)),
      row = w => [w, w.towns.includes(here) ? here : w.home],
      by = {
        city: () =>
          [...atlas.towns]
            .sort((a, b) => (b === here) - (a === here))
            .map(town => ({ name: town.plate, town, rows: hits.filter(w => w.towns.includes(town)).map(w => [w, town]) })),
        kind: () => KINDS.map(([kind, name]) => ({ name, rows: hits.filter(w => w.kind === kind).map(row) })),
        year: () => {
          const years = [...new Set(atlas.works.map(w => w.y))].sort((a, b) => b - a);
          return years.map(y => ({ name: y ? `started in ${y}` : 'no date', rows: hits.filter(w => w.y === y).map(row) }));
        },
      },
      groups = by[this.by]().filter(g => g.rows.length),
      best = ({ rows: [[w]] }) => rank(w) * 100 + atlas.works.indexOf(w);
    return this.q ? groups.sort((a, b) => best(a) - best(b)) : groups;
  }
  // 0: a whole word of the name. 1: a whole word elsewhere. 2: the start of a word in the name. 3: the start of a word elsewhere
  ranker() {
    if (!this.q) return () => 0;
    const q = this.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
      start = new RegExp('(?<![\\p{L}\\p{N}])' + q, 'u'),
      whole = new RegExp(start.source + '(?![\\p{L}\\p{N}])', 'u');
    return w => {
      const towns = w.towns.filter(t => t.mapped).map(t => `${t.plate} ${t.country}`),
        rest = [w.line, w.official, w.town, ...towns, w.y, w.when, w.with, w.plate, w.small].join(' ').toLowerCase();
      return whole.test(w.label) ? 0 : whole.test(rest) ? 1 : start.test(w.label) ? 2 : start.test(rest) ? 3 : NONE;
    };
  }
}
