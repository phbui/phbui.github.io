import { Style } from './style.js';

const PAPER = '#f0e5cc',
  INK = '#1f2a33',
  UMBER = '#8b7a5c',
  DESK = '#2e231d';
// An inked survey sheet with washes, on a dark table.
export class WalnutSurvey extends Style {
  static id = 'walnut';
  static label = 'walnut survey';
  static about = 'an old survey sheet in ink and wash.';
  static chips = ['iInk', 'iWall', 'iWater'];
  static page = {
    paper: PAPER,
    ink: INK,
    soft: '#5a5345',
    edge: UMBER,
    line: '#d8c8a4',
    red: '#a5281c',
    hot: '#861d13',
    table: DESK,
    field: '#faf3e2',
    wash: '#e4d5b3',
    ghost: 'rgba(240,229,204,.55)',
    lamp: UMBER,
    rim: PAPER,
    scheme: 'light',
  };
  static town = {
    wall: '#e6d6b4',
    roof: '#faf3e2',
    brick: '#bf7a4e',
    gold: '#cf9f4c',
    glass: '#8da3a5',
    leaf: '#97a079',
    ground: '#dccaa4',
    foot: '#4d392c',
    dark: '#1f2a33',
  };
  sun = [-866, -380, 640];
  blob = [INK, 0.34];
  marks = [PAPER, INK];
  stroke = 380;
  wobble = 5;
  brush = { seed: 33, strokes: 300, length: [130, 320], width: [36, 84], bristles: 13, dry: 0.3, tilt: 0.8, hatch: true };
  static inks = {
    iInk: INK,
    iPaper: '#efe3c8',
    iPaper2: '#dccaa4',
    iWall: '#e6d6b4',
    iUmber: '#8f6f4c',
    iShade: '#5d5348',
    iRust: '#bf7a4e',
    iMoss: '#97a079',
    iSlate: '#8da3a5',
    iWater: '#5f8682',
    iWater2: '#a7b8a6',
    iDeep: '#36585f',
    iDesk: DESK,
    iDesk2: '#4d392c',
    iDesk3: '#6b4f3a',
  };
  paint = `
float line(float d, float w) { return 1. - smoothstep(w, w + .9, d / uDots); }
vec3 building(Surface s) {
  float px = min(s.size, s.wall ? s.high * 1.4 : 1e3) / uMetres / 1.25, ink = smoothstep(4., 13., px), pool = smoothstep(2.5, 6., px), id; float q = s.big * 1.1 + (s.tint - .5) * .8; vec3 wash = q < .0 ? iPaper : q < .3 ? iRust : q < .5 ? iMoss : iSlate, o; float lit = s.sun * smoothstep(0., .55, s.facing), k = .5 + s.br * .7;
  if (s.wall) { float t = lit + s.br * .22; o = mix(mix(iShade, iUmber, .35 + s.br), mix(iWall, wash, .3 * k), smoothstep(.22, .40, t)); o = mix(o, iInk, hatched(s, clamp(.78 - t * 1.1, 0., .8)) * .72 * ink); float w = windows(s, vec2(8., 7.), vec2(.34, .5), id); o = mix(o, iInk, w * .7 * step(.2, id)); }
  else { float t = s.sun + s.br * .2; vec3 c = mix(iPaper, wash, .72 * k + .1); c *= mix(vec3(.80, .66, .50), vec3(1.), smoothstep(3., 12., px)); c = mix(c, c * wash, (1. - smoothstep(1., 5., s.edge / uDots + s.br * 3.)) * .5 * ink); o = mix(mix(c, iShade, .62), c, smoothstep(.3, .45, t)); o = mix(o, iInk, hatched(s, .62 * (1. - s.sun)) * .6 * ink); }
  float w = mix(.0, .85, ink) + s.br * .9 * ink; return mix(o, iInk, line(s.edge, w) * .9 * pool);
}
vec3 thing(Surface s) { float t = s.sun * smoothstep(0., .5, s.facing) + s.br * .2; vec3 lit = mix(s.own, s.own * iPaper, .6) * (1. + s.br * .14); if (s.wall) lit = mix(lit, lit * iWall * vec3(.9, .82, .68), .8); vec3 o = mix(mix(s.own * iUmber * 1.3, iShade * (.3 + s.own), .5), lit, smoothstep(.16, .36, t)); o = mix(o, iInk, hatched(s, .62 * (1. - t)) * .45); return mix(o, iInk, line(s.edge, .55 + s.br * .8) * .88 * smoothstep(4., 12., s.size / uMetres)); }
vec3 look(Surface s) {
  #if KIND == 0
    return building(s);
  #elif KIND == 1
    float q = s.br + s.big * .5; vec3 o = mix(iWater, iWater2, smoothstep(.06, .16, q)); o = mix(o, iDeep, smoothstep(-.16, -.26, q) * .75); float rim = 1. - smoothstep(.0, .03, abs(q - .05)); o = mix(o, iDeep, rim * .35); return mix(mix(o, iInk, .5), o, smoothstep(.3, .5, s.sun + s.br * .3));
  #elif KIND == 2
    vec3 o = mix(iDesk, iDesk2, smoothstep(-.25, .15, s.br + s.pool * .7 - .3)); o = mix(o, iDesk3, smoothstep(.25, .45, s.br * .7 + s.pool * .7 - .1)); return o * mix(.5, 1., smoothstep(.3, .5, s.sun + s.br * .3));
  #elif KIND == 3
    if (s.own.b > .45) { vec3 o = mix(iPaper, iPaper2, smoothstep(-.2, .35, s.br + s.big * .6 - s.pool * .25)); o = mix(o, mix(o, iMoss, .4), smoothstep(.16, .3, s.big + s.br * .25)); float t = s.sun + s.br * .14; o = mix(mix(o, iShade, .55), o, smoothstep(.3, .45, t)); return mix(o, iInk, hatched(s, .58 * (1. - s.sun)) * .55); }
    float t = s.sun * smoothstep(0., .4, s.facing) + s.br * .3; return mix(iDesk2, mix(iUmber, iRust, .3 + s.br * .6), smoothstep(.15, .4, t));
  #elif KIND == 4
    return s.own.r > .7 ? building(s) : thing(s);
  #else
    return thing(s);
  #endif
}
vec3 paint(Surface s) { vec3 o = look(s); o *= 1. + s.gr * .15; return mix(o * vec3(.55, .54, .58), o, uLamp); }`;
}
