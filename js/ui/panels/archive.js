import { ARCHIVE } from '../../data/site.js';
import { Panel } from '../panel.js';

export class ArchivePanel extends Panel {
  static id = 'archive';
  static over = true;
  title() {
    return 'portfolio archive';
  }
  body() {
    const rows = ARCHIVE.map(v => `<li>${this.link([v.name, v.href])}<br>${v.years}. ${v.line}</li>`).join('');
    return `<p class="lead">earlier versions of this site, kept the way they were.</p><p>each one is frozen, and nothing in it is updated. for current info, use this site or the academic page.</p><ul class="credits">${rows}</ul><p class="links">${this.academic()}</p>`;
  }
}
