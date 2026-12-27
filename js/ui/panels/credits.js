import { atlas } from '../../model/atlas.js';
import { Panel } from '../panel.js';

export class CreditsPanel extends Panel {
  static id = 'credits';
  static over = true;
  static stop = 'full';
  title() {
    return 'where the data comes from';
  }
  body() {
    return '<p class="lead">every city here is built from open data.</p><ul class="credits"></ul>';
  }
  async mounted() {
    const u = this.find('.credits');
    try {
      const lines = await atlas.credits();
      u.innerHTML = lines
        .map(c => `<li><b>${c.what}</b><br>${this.link([c.line, c.url])}<br><small>${c.licence}</small></li>`)
        .join('');
    } catch {
      u.innerHTML = '<li>the credits did not load.</li>';
    }
  }
}
