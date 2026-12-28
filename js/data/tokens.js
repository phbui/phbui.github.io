// Every value that two files need: colours, sizes and times. The model, the looks and the panels import it, and tools/looks.py writes it into theme.css for the style sheet.

// the first mockup's materials. White card shows them as they are, and the other looks repaint them
export const CARD = {
  card: '#fbf8f1',
  ground: '#efe9dd',
  wood: '#c9a877',
  pale: '#b8935f',
  water: '#a9c4c9',
  table: '#d9cfbf',
  ink: '#1c1b19',
  red: '#c8452d',
  head: '#efe0c8',
  road: '#cbc2b2',
  soil: '#8f7a5f',
  shade: '#3a3226',
  white: '#ffffff',
  dull: '#b9b1a3',
  gold: '#e0a62f',
  glass: '#86b3b0',
  leaf: '#7f9a5c',
  dust: '#d9cdb9',
  path: '#d6cbb8',
  window: '#3a2320',
  chassis: '#5a504a',
  motor: '#4a4640',
  bulb: '#fff0dc',
};
// a flat round shadow under a small thing: its colour and how strong it is
export const SHADOW = [CARD.shade, 0.2];

// name plates look the same in every look
export const PLATE = {
  paper: '#fbfaf7',
  ink: CARD.ink,
  act: '#a93720',
  hot: '#ffe9c4',
  bulb: CARD.bulb,
  on: CARD.white,
};

// pixels. The style sheet and the scripts both read these, so a size or a time is written here and nowhere else
export const SIZE = {
  tap: 48, // the smallest target for a finger
  tapLow: 44, // the same on a phone held sideways
  plate: 28, // the height of a name plate with one line
  dot: 12, // a place whose name has no room
  header: 56, // one row at the top
  headerLow: 48,
  bar: 64, // the row of buttons at the foot
  badge: [88, 128, 72], // the corner where the piece of a city stands: upright, beside a column, and on a phone held sideways
  sheet: 560, // the widest a sheet gets
  side: [340, 27, 400], // the column on a desktop: smallest, share of the window in hundredths, widest
  sideLow: 320, // the column on a phone held sideways
  wideFrom: 840, // from this width the panel is a column
  lowTo: 480, // up to this height a sideways window is a phone
  stops: { peek: 112, mid: [52, 440], top: 72 }, // where a sheet rests: a little, half (a share of the window, and the most), and all but this much
  space: [4, 8, 12, 16, 24, 32, 48, 64],
  radius: { mark: 4, control: 8, sheet: 16 },
};
// how many names stand on the table at once
export const NAMES = { phone: 7, card: 4, wide: 20 };

// [weight, size and line height in rem, family]. Five sizes and no more
export const TYPE = {
  small: [400, '.8125rem/1.25rem', 'sans'],
  ui: [600, '.9375rem/1.25rem', 'sans'],
  body: [400, '1.0625rem/1.5rem', 'sans'],
  say: [400, '1.25rem/1.75rem', 'sans'],
  name: [500, '1.25rem/1.375rem', 'serif'], // the name of a place, the size of speech
  title: [500, 'clamp(1.625rem, 1.439rem + .762vw, 2.125rem)/1.15', 'serif'],
};
export const TITLE_LOW = '1.375rem/1.15';

// drawings a second for everything that is drawn in held steps, see hold.js. Rising blocks count their time in drawings as well
export const FPS = 12;
const drawings = n => (n * 1000) / FPS;
// milliseconds
export const TIME = {
  press: 80,
  step: drawings(1),
  quick: 167,
  base: 250,
  sheet: 333,
  back: 250,
  flight: 1000, // to a thing on the same table
  enter: 1600, // from the world into a city
  leave: 1000, // and back
  hint: 1500,
};
// how a move starts and ends, as the four numbers of a cubic curve
export const EASE = { in: [0.05, 0.7, 0.1, 1], out: [0.3, 0, 0.8, 0.15], move: [0.2, 0, 0, 1] };
