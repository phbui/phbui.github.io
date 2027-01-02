import { Panel } from '../panel.js';

// what the table is
export class AboutPanel extends Panel {
  static id = 'about';
  title() {
    return 'the working model';
  }
  body({ town }) {
    return `<p class="lead">a tabletop ${town.plate}, in thick chalky paint at midday. red means tap me.</p><p>the blocks come from public building files. where a city publishes no heights, they come from laser scans made from a plane. every pin stands at the real place, as far as the records say.</p><p>the citizens are 30 metres tall, so they are not to scale. please don't tell them.</p><div class="also">${this.rows([['credits', 'where the data comes from']])}</div>`;
  }
}
