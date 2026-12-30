import { things } from '../../model/atlas.js';
import { Panel } from '../panel.js';

// one place that holds several works, or the shelf
export class PlacePanel extends Panel {
  static id = 'place';
  title({ place }) {
    return place.plate;
  }
  body({ town, place }) {
    const rows = this.rows(place.works.map(w => [town.pathOf(w), w.label]));
    return `<p class="lead">${things(place.works.length)} ${town.lead ?? 'here.'}</p>${town.lead || !place.where ? '' : `<p class="meta">${place.where}</p>`}<div class="also">${rows}</div>`;
  }
}
