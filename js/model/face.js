// The tone of each side of a block. It comes from the way the side faces and from where the lamp hangs, and not from a shadow, so a block reads as solid while the shadows are off or too coarse.
// A roof is the brightest. A wall gets darker as it turns from the lamp, and warmer on one side of it and cooler on the other. The lamp follows the camera, so two walls that meet at a corner in view never have the same tone. The foot of every wall is darker, which stands in for the shadow where a block meets the ground.
import * as T from 'three';

// where the lamp hangs, seen from the table. The painter sets it for every picture
export const FACE = { uSunWay: { value: new T.Vector3(-0.7, 0.6, 0.3) } };
export const FACE_HEAD = 'uniform vec3 uSunWay;\n',
  FACE_VARYING = 'varying vec4 vFace;\n'; // the tone, and how far up the wall
export const FACE_VERTEX = `{ vec2 sun = normalize(uSunWay.xz); float to = dot(normal.xz, sun), beside = dot(normal.xz, vec2(-sun.y, sun.x));
vFace = vec4(normal.y > .5 ? vec3(1.05) : (.86 + .08 * to) * mix(vec3(.94, .985, 1.07), vec3(1.05, 1., .92), .5 + .5 * beside), aEdge.w > 0. ? aEdge.z / max(aEdge.w, 1.) : 1.); }\n`;
export const FACE_PAINT = 'outgoingLight *= vFace.rgb * mix(.72, 1., smoothstep(0., .5, vFace.w));\n';
