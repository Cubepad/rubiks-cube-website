import type { TwistyPlayer } from "cubing/twisty";

// How far each corner is rounded, where a whole piece is 1 wide
const STICKER_RADIUS = 0.12;
const PLASTIC_RADIUS = 0.13;

// A 2x2's pieces are this much bigger. Their stickers grow a little less, which
// keeps a black edge around white ones on a light page.
const BIG_PIECE = 1.5;
const BIG_STICKER = 1.4;

// The few parts of three.js used here. The cube already comes with it, so the
// classes are taken from the shapes it made instead of loading them again.
interface Attribute {
  count: number;
  getX(index: number): number;
  getY(index: number): number;
  getZ(index: number): number;
  setXYZ(index: number, x: number, y: number, z: number): void;
}
interface Geometry {
  attributes: { position: Attribute };
  setAttribute(name: string, attribute: Attribute): void;
  computeBoundingSphere(): void;
}
interface Vector {
  multiplyScalar(scale: number): Vector;
  addScalar(distance: number): Vector;
}
interface Mesh {
  geometry: Geometry;
  position: Vector;
  scale: Vector;
}
interface Piece {
  children: Mesh[];
  visible: boolean;
}
interface Cube3D {
  pieces: Record<"EDGES" | "CORNERS" | "CENTERS", Piece[]>;
  kpuzzleFaceletInfo: Record<string, { facelet: Mesh }[][]>;
  experimentalSetFoundationOpacity(opacity: number): void;
}
type AttributeClass = new (values: Float32Array, size: number) => Attribute;
type GeometryClass = new () => Geometry;
type BoxClass = new (...sizeAndSegments: number[]) => Geometry;

function makeSticker(original: Geometry) {
  const GeometryOf = original.constructor as GeometryClass;
  const AttributeOf = original.attributes.position
    .constructor as AttributeClass;

  const steps = 8;
  const outline: [number, number][] = [];
  for (let corner = 0; corner < 4; corner++) {
    const middle = Math.PI / 4 + (corner * Math.PI) / 2;
    const x = Math.sign(Math.cos(middle)) * (0.5 - STICKER_RADIUS);
    const y = Math.sign(Math.sin(middle)) * (0.5 - STICKER_RADIUS);
    for (let step = 0; step <= steps; step++) {
      const angle = ((corner + step / steps) * Math.PI) / 2;
      outline.push([
        x + Math.cos(angle) * STICKER_RADIUS,
        y + Math.sin(angle) * STICKER_RADIUS,
      ]);
    }
  }

  const triangles = outline.flatMap((point, index) => {
    const next = outline[(index + 1) % outline.length];
    return [0, 0, 0, ...point, 0, ...next, 0];
  });
  const sticker = new GeometryOf();
  sticker.setAttribute(
    "position",
    new AttributeOf(new Float32Array(triangles), 3)
  );
  return sticker;
}

// Rounds only the sides of a piece that face out of the cube, so there are no
// gaps between pieces. Pieces are drawn with their outer sides up, front and
// right; an edge piece has nothing on its right.
function makePlastic(
  original: Geometry,
  outerSides: boolean[],
  radius = PLASTIC_RADIUS
) {
  const BoxOf = original.constructor as BoxClass;
  const steps = 5;
  const segments = steps * 2 + 1;
  const box = new BoxOf(1, 1, 1, segments, segments, segments);
  const { position } = box.attributes;
  const inner = 0.5 - radius;

  // Moves the evenly spaced grid lines into the part that gets rounded
  const spread = (value: number) => {
    const line = Math.round((Math.abs(value) - 0.5 / segments) * segments);
    const size = inner + Math.tan(((line / steps) * Math.PI) / 4) * radius;
    return Math.sign(value) * size;
  };

  for (let index = 0; index < position.count; index++) {
    const point = [
      position.getX(index),
      position.getY(index),
      position.getZ(index),
    ].map(spread);
    const center = point.map((value, axis) =>
      outerSides[axis] ? Math.min(value, inner) : value
    );
    const offset = point.map((value, axis) => value - center[axis]);
    const length = Math.hypot(...offset);
    const scale = length > 0 ? radius / length : 0;
    // A point inside a flat side is already where it should be
    const rounded = point.map((value, axis) =>
      length > 0 ? center[axis] + offset[axis] * scale : value
    );
    position.setXYZ(index, rounded[0], rounded[1], rounded[2]);
  }
  box.computeBoundingSphere();
  return box;
}

let shapes:
  Record<"sticker" | "edge" | "corner" | "bigCorner", Geometry> | undefined;

// Hides everything but the corners and makes them half the cube wide, so they meet
// in the middle. They turn around the same point, so every move still works.
function keepCorners(cube: Cube3D) {
  for (const piece of [...cube.pieces.EDGES, ...cube.pieces.CENTERS]) {
    piece.visible = false;
  }
  for (const { children } of cube.pieces.CORNERS) {
    children.forEach((part, index) => {
      part.scale.multiplyScalar(index === 0 ? BIG_PIECE : BIG_STICKER);
      part.position.multiplyScalar(BIG_PIECE).addScalar((1 - BIG_PIECE) / 2);
    });
  }
}

// Gives the cube solid black plastic and slightly rounded squares and corners
export async function roundCube(player: TwistyPlayer, size: 2 | 3) {
  const cube =
    (await player.experimentalCurrentThreeJSPuzzleObject()) as unknown as Cube3D;
  // It is see-through by default, which turns it grey on a light page
  cube.experimentalSetFoundationOpacity(1);

  const facelets = Object.values(cube.kpuzzleFaceletInfo).flat(2);
  const plastic = cube.pieces.EDGES[0].children[0].geometry;
  shapes ??= {
    sticker: makeSticker(facelets[0].facelet.geometry),
    edge: makePlastic(plastic, [false, true, true]),
    corner: makePlastic(plastic, [true, true, true]),
    // Ends up with the same rounding once it is made bigger
    bigCorner: makePlastic(
      plastic,
      [true, true, true],
      PLASTIC_RADIUS / BIG_PIECE
    ),
  };

  for (const { facelet } of facelets) facelet.geometry = shapes.sticker;
  for (const piece of cube.pieces.EDGES) {
    piece.children[0].geometry = shapes.edge;
  }
  for (const piece of cube.pieces.CORNERS) {
    piece.children[0].geometry = size === 2 ? shapes.bigCorner : shapes.corner;
  }
  if (size === 2) keepCorners(cube);
}
