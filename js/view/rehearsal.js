// One small thing of every kind that a city is made of. The view draws them once while the visitor looks at the map, so every program a city needs is built before the first city opens.
import * as T from 'three';
import { BlockMesh } from '../model/blocks.js';
import { C, Kit, MAT } from '../model/kit.js';

// sheet: the mesh of the picture that fades, see dissolve.js
export function rehearsal(sheet) {
  const g = new T.Group(),
    box = kind => new Kit().box(1, 1, 1, C.card, 0, 0, 0).mesh(true, kind),
    put = (m, kind) => {
      if (kind) m.userData.kind = kind;
      g.add(m);
      return m;
    },
    corners = [
      [0, 0],
      [9, 0],
      [9, 9],
      [0, 9],
    ].map(q => new T.Vector2(...q)),
    work = new BlockMesh().build([[0, 9, [corners]]], { w: 9, h: 9, split: false });
  let block;
  do block = work.next();
  while (!block.done);
  g.add(block.value.root, box('mark'), box(), box('base'));
  const plain = box().geometry;
  for (const mat of [MAT.card, MAT.ink, MAT.blob]) put(new T.Mesh(plain, mat));
  put(new T.Mesh(plain, MAT.desk), 'desk').receiveShadow = true;
  put(new T.Mesh(plain, MAT.water), 'water').receiveShadow = true;
  // the letters on the boards
  put(new T.Mesh(plain, new T.MeshBasicMaterial({ map: MAT.desk.map, transparent: true })));
  // a printed strip of paper, seen from both sides
  put(new T.Mesh(plain, new T.MeshLambertMaterial({ map: MAT.desk.map, side: T.DoubleSide })));
  put(new T.Mesh(sheet.geometry, sheet.material));
  // and the small things there are many of
  for (const [mat, tint] of [[MAT.card], [MAT.card, true], [MAT.skin], [MAT.tinted, true], [MAT.solid], [MAT.ink], [MAT.blob]]) {
    const m = put(new T.InstancedMesh(plain, mat, 1));
    m.castShadow = true;
    m.setMatrixAt(0, new T.Matrix4());
    if (tint) m.setColorAt(0, new T.Color());
  }
  return g;
}
