import { SITE } from '../../data/site.js';
import { atlas } from '../../model/atlas.js';
import { Panel } from '../panel.js';

// every city with how much is there, and the shelf
export const cityRows = () =>
  `<ul class="cities">${atlas.towns
    .map(t => `<li><button type="button" class="item" data-item="${t.id}"><span>${t.plate}</span><small>${t.count}</small></button></li>`)
    .join('')}</ul>`;

// the column beside the world on a wide screen
export class CitiesPanel extends Panel {
  static id = 'cities';
  title() {
    return 'where it all stands';
  }
  body() {
    return `<p class="meta">${SITE.how}</p>${cityRows()}${this.looks()}`;
  }
  mounted() {
    this.onLooks();
  }
}
