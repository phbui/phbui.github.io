import { CARD, PLATE } from '../../data/tokens.js';
import { Style } from './style.js';

// The first mockup, unchanged: plain card and two lights.
export class WhiteCard extends Style {
  static id = 'white';
  static label = 'white card';
  static about = 'plain white card under a desk lamp.';
  static chips = [CARD.card, CARD.water, CARD.wood];
  static page = {
    paper: PLATE.paper,
    ink: CARD.ink,
    soft: '#5f5c55',
    edge: '#8a857a',
    line: '#dcd8cf',
    red: PLATE.act,
    hot: '#8c2c18',
    table: '#d3c8b7',
    field: CARD.white,
    wash: '#f1ece1',
    ghost: 'rgba(251,250,247,.55)',
    lamp: CARD.ink,
    rim: 'transparent',
    scheme: 'light',
  };
  key = [CARD.bulb, 0.9, 2.1];
  fill = ['#eef1f4', '#e6d6bd', 1.6, 2.2];
  get reads() {
    return 0;
  }
  begin() {}
  material(base) {
    return base;
  }
}
