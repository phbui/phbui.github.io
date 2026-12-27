import { Style } from './style.js';

const PAPER = '#fff8ea',
  DESK = '#b9a7b5',
  VIOLET = '#4f4a78';
// Thick chalky paint at midday.
export class ChalkNoon extends Style {
  static id = 'chalk';
  static label = 'chalk noon';
  static about = 'thick chalky paint at midday.';
  static chips = ['iShade', 'iLit', 'iWater'];
  static page = {
    paper: PAPER,
    ink: '#33274a',
    soft: '#655776',
    edge: '#8f7f9c',
    line: '#e6d6c6',
    red: '#b8391f',
    hot: '#982b14',
    table: DESK,
    field: '#fffdf7',
    wash: '#f6e6d0',
    ghost: 'rgba(255,248,234,.55)',
    lamp: VIOLET,
    rim: PAPER,
    scheme: 'light',
  };
  static town = {
    wall: '#f4e3c4',
    roof: '#fffaf0',
    brick: '#cf6a50',
    gold: '#e8a94a',
    glass: '#8fb6c4',
    leaf: '#8c9c64',
    ground: '#e0b795',
    foot: '#5b4652',
    dark: '#4f4a78',
  };
  sun = [-866, -420, 760];
  blob = ['#4d3f63', 0.34];
  marks = [PAPER, VIOLET];
  stroke = 330;
  wobble = 7;
  brush = { seed: 5, strokes: 760, length: [50, 130], width: [14, 30], bristles: 11, dry: 0.75, tilt: 1.1 };
  static inks = {
    iShade: '#6b5a7e',
    iShade2: VIOLET,
    iMid: '#c79a86',
    iLit: '#f4e3c4',
    iRoof: '#fff3da',
    iRose: '#e2937a',
    iSage: '#a9b894',
    iBlue: '#a9c0cc',
    iOchre: '#edbd74',
    iGround: '#cf9f82',
    iGround2: '#9dab78',
    iGround3: '#e0b795',
    iGroundShade: '#7d6486',
    iWater: '#4f9aa3',
    iWater2: '#86bdb4',
    iWater3: '#c9e2d2',
    iDeep: '#3b7690',
    iEdge: '#fffaf0',
    iDesk: DESK,
    iDesk2: '#cdb4ae',
  };
  paint = `
float relief(Surface s) { return clamp((dFdx(s.br) - dFdy(s.br)) * 1.6, -.5, .5); }
// neighbours share a pigment, so quarters read as patches of paint and not as confetti
vec3 pigment(Surface s) { float k = s.big * 1.3 + (s.tint - .5) * .5; return k < .06 ? iRoof : k < .26 ? iOchre : k < .52 ? iRose : iBlue; }
vec3 building(Surface s) {
  vec3 c = pigment(s), o, shade = mix(iShade, iShade2, smoothstep(-.1, .3, s.br)); float id, big = smoothstep(30., 60., s.size); c = mix(c, iRoof, big * .55); 
  if (s.wall) {
    float t = s.sun * smoothstep(.0, .75, s.facing) + s.br * .42; vec3 lit = mix(c * vec3(1., .93, .84), iLit * vec3(.98, .88, .76), .45), mid = mix(iMid, c, .3); o = mix(mix(shade, c, .16), mid, smoothstep(.10, .22, t)); o = mix(o, lit, smoothstep(.42, .56, t));
    o = mix(mix(shade, o, .45), o, smoothstep(0., min(16., s.tall * .6), s.up + s.br * 14.)); float w = windows(s, vec2(8., 7.), vec2(.42, .52), id); o = mix(o, mix(iShade2, iDeep, id), w * .62 * step(.18, id));
  } else { float t = s.sun + s.br * .3; o = mix(mix(shade, c, .3), mix(c, iRoof, .35 + s.br * .5), smoothstep(.32, .5, t)); }
  o *= 1. + s.br * .16; float lit = smoothstep(.2, .6, s.sun * step(.05, s.facing)); 
  return mix(o, iEdge, (1. - smoothstep(.7, 1.9, s.edge / uDots + s.gr * .8)) * step(-.10, s.br) * .8 * lit * smoothstep(5., 16., s.size / uMetres));
}
vec3 thing(Surface s) { float t = s.sun * smoothstep(0., .6, s.facing) + s.br * .34; vec3 shade = mix(iShade * (.35 + s.own), s.own, .22), lit = mix(s.own, s.own * (iLit + .12), .3) * (s.wall ? vec3(.93, .80, .68) : vec3(1.)); lit = mix(lit, lit * iOchre, smoothstep(.1, .3, s.br) * (s.wall ? .35 : .16)); lit = mix(lit, lit * iBlue * 1.1, smoothstep(-.24, -.4, s.br) * .4); vec3 o = mix(shade, lit, smoothstep(.15, .42, t)) * (1. + s.br * .14); return mix(o, iEdge * (.3 + s.own.r), (1. - smoothstep(.6, 1.8, s.edge / uDots + s.gr * .8)) * step(-.12, s.br) * .75 * step(.25, t) * smoothstep(5., 14., s.size / uMetres)); }
vec3 look(Surface s) {
  #if KIND == 0
    return building(s);
  #elif KIND == 1
    vec3 o = mix(iDeep, iWater, smoothstep(-.42, -.22, s.br + s.big * .3)); o = mix(o, iWater2, smoothstep(.12, .24, s.br + s.big * .25)); o = mix(o, iWater3, smoothstep(.40, .44, s.br)); return mix(mix(o, iShade2, .55), o, smoothstep(.3, .5, s.sun + s.br * .4));
  #elif KIND == 2
    vec3 o = mix(iDesk, iDesk2, smoothstep(-.1, .1, s.br * .8 + s.pool * .7 - .25 + s.big * .5)); o = mix(o, iGround3, smoothstep(.5, .7, s.pool + s.br * .5) * .6); return mix(mix(o, iShade, .62), o, smoothstep(.3, .5, s.sun + s.br * .4));
  #elif KIND == 3
    if (s.own.b > .45) { vec3 o = mix(iGround, iGround2, smoothstep(.05, .2, s.big + s.br * .35)); o = mix(o, iGround3, smoothstep(.12, .26, s.br - s.big * .4)); return mix(iGroundShade * (1. + s.br * .25), o * (1. + s.br * .1), smoothstep(.32, .5, s.sun + s.br * .3)); }
    float t = s.sun * smoothstep(0., .5, s.facing) + s.br * .4; return mix(iShade, mix(iOchre, iMid, .45 - s.br * .6), smoothstep(.2, .4, t));
  #elif KIND == 4
    return s.own.r > .7 ? building(s) : thing(s);
  #else
    return thing(s);
  #endif
}
vec3 paint(Surface s) { vec3 o = look(s); float k = relief(s);
  #if KIND == 0
    k *= smoothstep(20., 60., s.size / uMetres);
  #endif
  o *= 1. + k * .30 + s.gr * .07; return mix(o * vec3(.62, .60, .70), o, uLamp); }`;
}
