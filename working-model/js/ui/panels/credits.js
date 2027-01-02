import { atlas } from '../../model/atlas.js';
import { Panel } from '../panel.js';

const LICENCES = {
  'Open Database License 1.0': 'https://opendatacommons.org/licenses/odbl/1-0/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'Open Data Commons PDDL': 'https://opendatacommons.org/licenses/pddl/1-0/',
};

export class CreditsPanel extends Panel {
  static id = 'credits';
  static over = true;
  static stop = 'full';
  title() {
    return 'where the data comes from';
  }
  body() {
    return '<p class="lead">every city here is built from open data. the water everywhere, and all of singapore, pittsburgh and the air force lab, come from openstreetmap. those files are under the open database license, so anyone may copy and change them under the same license.</p><ul class="credits"></ul>';
  }
  async mounted() {
    const u = this.find('.credits');
    try {
      const lines = await atlas.credits();
      u.innerHTML = lines
        .map(c => `<li><b>${c.what}</b><br>${this.link([c.line, c.url])}<br><small>${LICENCES[c.licence] ? this.link([c.licence, LICENCES[c.licence]]) : c.licence}</small></li>`)
        .join('');
    } catch {
      u.innerHTML = '<li>the credits did not load.</li>';
    }
  }
}
