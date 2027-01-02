// One material per kind of surface, shared by every level, so a new city compiles nothing new. A level never disposes of these.
import * as T from 'three';
import { CARD, SHADOW } from '../data/tokens.js';
import { FACE, FACE_HEAD, FACE_PAINT, FACE_VARYING, FACE_VERTEX } from './face.js';
import { RISE, RISE_BODY, RISE_HEAD } from './rise.js';

// the blocks of a city as plain card. tones: false for the shadow pass, which needs the shape alone
function growing(m, tones = true) {
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, RISE, tones && FACE);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 aEdge;\n' + RISE_HEAD + (tones ? FACE_HEAD + FACE_VARYING : ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + RISE_BODY + (tones ? FACE_VERTEX : ''));
    if (!tones) return;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\n' + FACE_VARYING)
      .replace('#include <opaque_fragment>', FACE_PAINT + '#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => (tones ? 'growing' : 'casting');
  return m;
}

// the lamp's pool of light, painted on the desk
function pool() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d'),
    r = g.createRadialGradient(118, 140, 10, 128, 128, 128);
  for (const [at, grey] of [
    [0, CARD.white],
    [0.32, '#fbfbfa'],
    [0.62, '#efeeec'],
    [1, '#e2dfda'],
  ])
    r.addColorStop(at, grey);
  g.fillStyle = r;
  g.fillRect(0, 0, 256, 256);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

const lambert = o => new T.MeshLambertMaterial(o);
export const MAT = {
  solid: lambert({ vertexColors: true }),
  tinted: lambert({ vertexColors: true }),
  card: lambert({ color: CARD.card }),
  skin: lambert({ color: CARD.head }),
  water: lambert({ color: CARD.water }),
  desk: lambert({ color: CARD.table, map: pool() }),
  city: growing(lambert({ color: CARD.card, vertexColors: true })),
  cast: growing(new T.MeshDepthMaterial(), false), // the same blocks for the lamp, so a shadow is as tall as its block
  ink: new T.MeshBasicMaterial({ color: CARD.ink }),
  blob: new T.MeshBasicMaterial({ color: SHADOW[0], transparent: true, opacity: SHADOW[1], depthWrite: false }),
};
export const SHARED = new Set(Object.values(MAT));
