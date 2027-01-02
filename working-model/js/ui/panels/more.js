import { Panel } from '../panel.js';

const ROWS = [
  ['contact', 'say hi'],
  ['settings', 'settings'],
  ['archive', 'portfolio archive'],
  ['credits', 'where the data comes from'],
];
export class MorePanel extends Panel {
  static id = 'more';
  static over = true;
  static model = true;
  title() {
    return 'more';
  }
  body() {
    const { view } = this.app,
      turn = view?.level?.turns ? '<button type="button" data-tool="turn">turn the table</button>' : '';
    return `<div class="also">${turn}${this.rows(ROWS)}</div>${!view ? '' : this.app.calm ? this.toggle('motion', 'motion', false) : this.toggle('pause', 'pause motion', view.paused)}<p class="links">${this.academic()}</p>`;
  }
  mounted() {
    this.onToggle('pause', on => this.app.pause(on));
    this.onToggle('motion', on => this.app.setCalm(!on));
  }
}
