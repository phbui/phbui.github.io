// The shader every painted look shares. It fills one Surface, and the look's paint() turns that into a colour.
import { FACE_HEAD, FACE_PAINT, FACE_VARYING, FACE_VERTEX } from '../../model/face.js';
import { RISE_HEAD, RISE_BODY } from '../../model/rise.js';

export const KINDS = { city: 0, water: 1, desk: 2, base: 3, mark: 4, solid: 5, drone: 6 };
// one very large stroke, the same for a whole quarter. A block reads it at its corners, and wide ground reads it in every dot
const BIG = 'mat2(.8, .6, -.6, .8) * vWorld.xz * uScale.z';
export const VERTEX_HEAD = `
varying vec3 vO, vWorld, vSide;
#if KIND == 0
attribute vec4 aBlock; varying vec4 vBlock; varying float vBig; uniform sampler2D uBrush; uniform vec4 uScale;
${FACE_HEAD}${FACE_VARYING}${RISE_HEAD}#endif
#if KIND != 1 && KIND != 2
attribute vec4 aEdge; varying vec4 vEdge;
#endif
`;
export const VERTEX_BODY = `
#if KIND == 0
${RISE_BODY}${FACE_VERTEX}#endif
float grown = length(modelMatrix[0].xyz); vO = position * grown;
#if KIND == 1 || KIND == 3
vO += modelMatrix[3].xyz; // the paint goes on from one copy of the ground to the next
#endif
vec4 paintAt = vec4(transformed, 1.);
#if KIND == 0
vBlock = aBlock; vSide = vec3(0.);
#else
vSide = normal;
#endif
#if KIND != 1 && KIND != 2
vEdge = aEdge * grown;
#endif
#if KIND == 0
vEdge /= 8.;
#endif
#ifdef USE_INSTANCING
paintAt = instanceMatrix * paintAt;
#endif
vWorld = (modelMatrix * paintAt).xyz;
#if KIND == 0
vBig = textureLod(uBrush, ${BIG}, 4.).r - .5;
#endif
`;
export const FRAGMENT_HEAD = `
uniform sampler2D uBrush; uniform vec4 uScale, uPool; uniform float uMetres, uLamp, uDots, uFace, uWobble, uKey, uLift; ${FACE_HEAD}varying vec3 vO, vWorld, vSide;
#if KIND == 0
varying vec4 vBlock; varying float vBig; ${FACE_VARYING}
#endif
#if KIND != 1 && KIND != 2
varying vec4 vEdge;
#endif
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ]; vec4 paintShadow[ NUM_DIR_LIGHT_SHADOWS ];
#endif
struct Surface {
  bool wall;          // a side, not a top
  float facing, sun;  // how much it faces the lamp, and 0 in a cast shadow
  float br, gr, big;  // stroke, grain and one very large stroke, each from -.5 to .5
  float hatch;        // 1 on a hatch line
  vec3 h0;            // hatch thresholds of the two scales, and the blend
  float edge, top;    // screen dots to the nearest edge, and to the top edge of a wall
  float up, tall, high, size; // metres above the foot, the true height of the wall, the height it is drawn with, and the size of the block in the unit of aBlock, see blocks.js
  float along; float tint, luck, pool; vec3 own, at, n; vec2 p;
};
// a hard cut with one soft screen dot, so no torn edge looks like stairs
float cut(float at, float x) { float w = max(fwidth(x), 1e-4); return clamp((x - at) / w + .5, 0., 1.); }
float nearest(vec3 e) { vec3 x = dFdx(e), y = dFdy(e), px = e / max(sqrt(x * x + y * y), vec3(1e-5)); return min(px.x, min(px.y, px.z)); }
// bends the strokes a little, so the eye does not find the tile. It works on the scaled place, which keeps the two sizes in step
vec2 bend(vec2 q) { return q + vec2(.34 * sin(q.y * 1.9 + .6), .19 * sin(q.x * 1.37 + 1.)); }
float drift(vec2 q) { return sin(q.x * 1.13 + 2. * sin(q.y * .83)) * .5 + sin(q.y * 1.71 - q.x * .47) * .5; }
float hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hatched(Surface s, float dark) { vec2 k = smoothstep(vec2(-.05), vec2(.05), s.h0.xy - (1. - dark)) * step(.1, s.h0.xy); return mix(k.x, k.y, s.h0.z); }
// one painted window per cell: 1 inside it. It fades out before it gets too small to read
float windows(Surface s, vec2 cell, vec2 pane, out float id) {
  vec2 q = vec2(s.along, s.up - 3.) / cell, f = fract(q) - .5 + vec2(s.br, s.gr) * .10; id = hash2(floor(q) + floor(s.tint * 91.) * 7.); float dot1 = uMetres / cell.y * 1.4;
  vec2 k = smoothstep(vec2(dot1), vec2(-dot1), abs(f) - pane * .5); return s.wall && s.up > 3. && s.tall - s.up > 1.5 ? k.x * k.y * smoothstep(.24, .12, uMetres / cell.y) : 0.;
}
`;
export const FRAGMENT_FILL = `
Surface s; s.own = diffuseColor.rgb; diffuseColor.rgb = vec3(1.); s.at = vWorld;
{
  vec3 n = normalize((vec4(normal, 0.) * viewMatrix).xyz); s.n = n; s.wall = abs(n.y) < .7; s.edge = s.top = 1e3; s.up = vWorld.y; s.tall = s.high = 30.; s.size = 60.; s.tint = .5; s.luck = .5; s.along = 0.; vec2 p;
  #if KIND == 0
    s.wall = vEdge.w > 0.; s.tint = vBlock.z; s.luck = vBlock.w; s.size = vBlock.y * 255.; vec3 e = s.wall ? vec3(vEdge.x, vEdge.y - vEdge.x, vEdge.w - vEdge.z) : vEdge.xyz;
    vec3 ex = dFdx(e), ey = dFdy(e), px = e / max(sqrt(ex * ex + ey * ey), vec3(1e-5)); s.edge = min(px.x, min(px.y, px.z)); 
    if (s.wall) { s.up = vEdge.z; s.tall = vEdge.w; s.high = s.tall + uLift; s.along = vEdge.x; s.top = px.z; p = vEdge.xz + vBlock.xw * vec2(977., 613.); if (vBlock.w > .45) p = p.yx; } else { float a = vBlock.x * 6.283; p = mat2(cos(a), sin(a), -sin(a), cos(a)) * vO.xz; }
  #elif KIND == 1 || KIND == 2
    p = mat2(cos(uFace), sin(uFace), -sin(uFace), cos(uFace)) * vO.xz;
  #else
    if (vEdge.y > 0.) { s.edge = min(nearest(vec3(vEdge.x, vEdge.y - vEdge.x, vEdge.z)), nearest(vec3(vEdge.w - vEdge.z))); s.size = min(vEdge.y, vEdge.w); }
    vec3 a = abs(vSide); p = a.y > a.x && a.y > a.z ? vO.xz : a.x > a.z ? vO.zy : vO.xy;
  #endif
  #if KIND == 2
    p *= .5;
  #endif
  s.p = p;
  vec2 q0 = p * uScale.x, q1 = q0 * .5; float wander = 0.;
  #if KIND == 1 || KIND == 2 || KIND == 3
    wander = mix(drift(q0), drift(q1), uScale.y); q0 = bend(q0); q1 = bend(q1);
  #endif
  vec4 b0 = texture2D(uBrush, q0);
  // two stroke sizes, one twice the other, blended so nothing pops while the camera flies
  vec4 b1 = texture2D(uBrush, q1); float f = uScale.y, k = 1. / sqrt(f * f + (1. - f) * (1. - f)); s.br = clamp((mix(b0.r, b1.r, f) - .5) * k, -.5, .5); s.gr = clamp((mix(b0.g, b1.g, f) - .5) * k, -.5, .5); s.h0 = vec3(b0.b, b1.b, f);
  #if KIND == 0
    s.big = vBig;
  #else
    s.big = texture2D(uBrush, ${BIG}).r - .5;
  #endif
  #if KIND > 4
    if (vEdge.y <= 0.) { s.br *= .35; s.big = 0.; s.h0 = vec3(0.); } // round things have no flat side for a stroke to lie on
  #endif
  s.br = clamp(s.br + wander * .09, -.5, .5);
  s.pool = 1. - length(vWorld.xz - uPool.xy) / uPool.z;
  // a cast shadow is looked up a stroke's width to the side, along the surface, so its edge is a brush edge
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    vec3 along = s.wall ? normalize(vec3(n.z, 0., -n.x)) : vec3(1., 0., 0.), across = s.wall ? vec3(0., 1., 0.) : vec3(0., 0., 1.); 
    paintShadow[0] = vDirectionalShadowCoord[0] + directionalShadowMatrix[0] * vec4((along * s.br + across * (s.gr * .5 - s.br * .6)) * uWobble * uMetres, 0.);
    #define vDirectionalShadowCoord paintShadow
  #endif
}
`;
export const FRAGMENT_PAINT = `
// how much a side faces the lamp comes from where the lamp hangs now. The light of three.js only says where a cast shadow lies, and it moves less often
{ float lit = max(dot(normal, directionalLights[0].direction), 0.); s.sun = lit > .015 ? clamp(reflectedLight.directDiffuse.g * PI / (uKey * lit), 0., 1.) : 1.; }
s.facing = max(dot(s.n, uSunWay), 0.);
outgoingLight = paint(s);
#if KIND == 0
${FACE_PAINT}#endif
#include <opaque_fragment>`;
