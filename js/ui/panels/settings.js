import { Panel } from '../panel.js';

const QUALITY = ['auto', 'light', 'full'].map(q => [q, q]);
export class SettingsPanel extends Panel {
  static id = 'settings';
  static over = true;
  static stop = 'full';
  static model = true;
  title() {
    return 'settings';
  }
  body() {
    const { calm, plain, quality, view } = this.app;
    return `${this.toggle('motion', 'motion', !calm)}${view ? this.toggle('plain', 'plain list, no model', plain) : ''}
      <div class="by" role="group" aria-label="picture quality">picture quality${this.choice('quality', QUALITY, quality)}</div>
      ${view ? this.looks() : ''}
      <p class="meta">auto starts light and gets sharper if your phone keeps up.</p>`;
  }
  mounted() {
    const { app } = this;
    this.onToggle('motion', on => app.setCalm(!on));
    this.onToggle('plain', on => app.setPlain(on));
    this.onChoice('quality', q => app.setQuality(q));
    this.onLooks();
  }
}
