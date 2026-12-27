import { LINKS } from '../../data/site.js';
import { Panel } from '../panel.js';

export class ContactPanel extends Panel {
  static id = 'contact';
  static over = true;
  title() {
    return 'say hi';
  }
  body() {
    return `<p class="lead">email is the best way to reach me.</p><div class="links column">${LINKS.map(this.link).join('')}${this.academic()}</div>`;
  }
}
