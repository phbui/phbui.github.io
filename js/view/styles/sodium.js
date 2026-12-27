import { Style } from './style.js';

const NIGHT = '#120f33';
// A night city in a few flat inks, under one low lamp.
export class SodiumPrint extends Style {
  static id = 'sodium';
  static label = 'sodium print';
  static about = 'a night in a few flat inks, under one low lamp.';
  static chips = ['iShade', 'iLit', 'iRim'];
  static page = {
    paper: '#17153a',
    ink: '#fbeed3',
    soft: '#b9b3dc',
    edge: '#7f7ab8',
    line: '#34306a',
    red: '#c92f4e',
    hot: '#a8203e',
    table: NIGHT,
    field: '#211e4d',
    wash: '#28245a',
    ghost: 'rgba(251,238,211,.4)',
    lamp: '#5a4d9c',
    rim: NIGHT,
    scheme: 'dark',
  };
  static town = {
    wall: '#d9627a',
    roof: '#ffd9a0',
    brick: '#f2a65a',
    gold: '#ffe9ad',
    glass: '#5a5fc0',
    leaf: '#1b8a8f',
    ground: '#3f3f92',
    foot: '#7b3f86',
    dark: '#1d1b4b',
  };
  sun = [-900, -330, 520];
  blob = ['#0d0b2a', 0.45];
  marks = ['#ffd9a0', '#1d1b4b'];
  stroke = 460;
  wobble = 4;
  brush = { seed: 21, strokes: 420, length: [110, 260], width: [22, 46], bristles: 7, dry: 0.35, tilt: 0.3 };
  static inks = {
    iShade: '#1d1b4b',
    iShade2: '#2c2a6e',
    iDim: '#3a3f8f',
    iDim2: '#343980',
    iLit: '#f2a65a',
    iRoof: '#ffd9a0',
    iRoof2: '#f7c07f',
    iRose: '#d9627a',
    iPlum: '#7b3f86',
    iGround: '#2f3478',
    iGround2: '#3f3f92',
    iNight: '#17163d',
    iWater: '#0f5e73',
    iWater2: '#1b8a8f',
    iRim: '#ff5d73',
    iGlass: '#ffe9ad',
    iDesk: NIGHT,
  };
  paint = `
// the lamp's reach in flat bands with torn edges
vec3 bands(float g, vec3 a, vec3 b, vec3 c, vec3 d) { return g > .60 ? a : g > .30 ? b : g > .08 ? c : d; }
vec3 building(Surface s) {
  float reach = s.pool + s.big * .22 + s.br * .10 + (s.tint - .5) * .16, on = mix(.12, 1., uLamp); reach *= on; vec3 dark = s.luck < .34 ? iDim2 : iDim, o; float id;
  float calm = smoothstep(14., 50., s.size / uMetres); // small blocks stay one flat ink, or the city turns to noise
  if (s.wall) {
    float t = s.sun * smoothstep(.08, .5, s.facing) + s.br * .24 * calm; o = mix(mix(mix(iShade, iShade2, step(.1, s.br + s.tint - .5)), dark, cut(.16, t)), bands(reach + .06, iLit, iLit, iRose, iPlum), cut(.45, t));
    float w = windows(s, vec2(7.5, 7.), vec2(.44, .5), id); if (t > .45) o = mix(o, iPlum, w * step(.25, id) * .75); else o = mix(o, id > .8 ? iLit : iGlass, w * step(.62, id));
    o = mix(o, iRim, (1. - smoothstep(1.1, 1.9, s.top / uDots)) * step(.45, t) * smoothstep(2., 6., s.high / uMetres));
  } else {
    float t = s.sun + s.br * .12 * calm; o = mix(bands(reach, iRoof2, iLit, iRose, iPlum), bands(reach, iRoof, iRoof2, mix(iRose, iLit, .35), mix(iPlum, iRose, .25)), cut(-.18, s.br * mix(.5, 1., calm) + (s.luck - .5) * (1. - calm))); o = mix(iShade2, o, cut(.4, t));
    if (t > .4) o = mix(o, iRim, (1. - smoothstep(.7, 1.5, s.edge / uDots)) * smoothstep(12., 34., s.size / uMetres) * .55);
  }
  return o;
}
vec3 thing(Surface s) {
  float t = s.sun * smoothstep(.02, .4, s.facing) + s.br * .2; vec3 lit = mix(s.own, iLit * (.35 + s.own), .22) * (1. + s.br * .08), dark = mix(s.own * iDim * 1.6, iShade2, .5); if (s.wall) lit = mix(lit, lit * iLit, .42); lit = mix(lit, lit * iRoof2, cut(.24, s.br) * .5); vec3 o = mix(dark, lit, cut(.33, t) * mix(.35, 1., uLamp));
  return mix(o, s.own.r < .1 ? iPlum : iRim, (1. - smoothstep(.6, 1.5, s.edge / uDots)) * step(.33, t) * smoothstep(5., 14., s.size / uMetres) * .75);
}
vec3 paint(Surface s) {
  #if KIND == 0
    return building(s);
  #elif KIND == 1
    float reach = (s.pool + s.big * .3) * uLamp; vec3 o = mix(iWater, iWater2, cut(.36, s.br) * .45 + step(.3, reach) * .25); return mix(mix(iNight, iWater, .5), o, cut(.35, s.sun + s.br * .3));
  #elif KIND == 2
    float g = (s.pool + s.br * .16 + s.big * .16) * uLamp; vec3 o = g > .62 ? mix(iPlum, iRose, .35) : g > .42 ? mix(iPlum, iGround, .35) : g > .2 ? iGround : g > .02 ? mix(iGround, iDesk, .55) : iDesk; return mix(iDesk * .8, o, cut(.35, s.sun + s.br * .3));
  #elif KIND == 3
    if (s.own.b > .45) { float g = (s.pool + s.big * .2) * uLamp + s.br * .1; vec3 o = g > .52 ? mix(iGround2, iPlum, .55) : g > .24 ? iGround2 : iGround; return mix(iNight, o, cut(.3, s.sun + s.br * .12)); }
    float t = s.sun * smoothstep(.02, .3, s.facing) + s.br * .25; return t > .35 ? (s.br > .1 ? iLit : mix(iLit, iRose, .45)) * mix(.4, 1., uLamp) : mix(iShade, iPlum, .3);
  #elif KIND == 4
    return s.own.r > .7 ? building(s) : thing(s);
  #elif KIND == 6
    vec3 c = s.own.r < .1 ? iRoof : iRim; return s.facing > .2 ? c : mix(c, iPlum, .6);
  #else
    return thing(s);
  #endif
}`;
}
