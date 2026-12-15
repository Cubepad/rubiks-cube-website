import { useEffect, useState, type CSSProperties } from "react";
import type { TwistyPlayer } from "cubing/twisty";
import classes from "./LandingPad.module.css";

// These match the camera the cube is drawn with, so the pad lines up with it
const FIELD_OF_VIEW = 20;
const START_VIEW = { latitude: 35, longitude: 30, distance: 6 };

// The cube is 1 wide and centered on 0
const PAD_TOP = -0.53;
const PAD_DEPTH = 0.06;
const TILE = 0.54;
const TILE_GAP = 0.04;
const CORNER = 0.09;

type View = typeof START_VIEW;
type Point = [number, number];

const radians = (degrees: number) => (degrees * Math.PI) / 180;

function createProjection({ latitude, longitude, distance }: View) {
  const [sinLat, cosLat] = [
    Math.sin(radians(latitude)),
    Math.cos(radians(latitude)),
  ];
  const [sinLon, cosLon] = [
    Math.sin(radians(longitude)),
    Math.cos(radians(longitude)),
  ];
  const zoom = 1 / Math.tan(radians(FIELD_OF_VIEW / 2));

  return (x: number, y: number, z: number): Point => {
    const across = x * cosLon - z * sinLon;
    const towards = x * sinLon + z * cosLon;
    const up = y * cosLat - towards * sinLat;
    const depth = distance - (y * sinLat + towards * cosLat);
    return [(across / depth) * zoom, (-up / depth) * zoom];
  };
}

function roundedSquare(centerX: number, centerZ: number, size: number) {
  const inner = size / 2 - CORNER;
  const points: Point[] = [];
  for (let step = 0; step < 24; step++) {
    const corner = Math.floor(step / 6);
    const angle = radians(corner * 90 + ((step % 6) / 5) * 90);
    const signX = corner === 0 || corner === 3 ? 1 : -1;
    const signZ = corner < 2 ? 1 : -1;
    points.push([
      centerX + signX * inner + Math.cos(angle) * CORNER,
      centerZ + signZ * inner + Math.sin(angle) * CORNER,
    ]);
  }
  return points;
}

// The outline around a set of points, used for the tile and its edge together
function outline(points: Point[]) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: Point[]) => {
    const hull: Point[] = [];
    for (const point of list) {
      while (hull.length > 1) {
        const [a, b] = [hull[hull.length - 2], hull[hull.length - 1]];
        const turn =
          (b[0] - a[0]) * (point[1] - a[1]) - (b[1] - a[1]) * (point[0] - a[0]);
        if (turn > 0) break;
        hull.pop();
      }
      hull.push(point);
    }
    return hull.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.reverse())];
}

const toPath = (points: Point[]) =>
  `M${points.map(([x, y]) => `${x.toFixed(4)} ${y.toFixed(4)}`).join("L")}Z`;

// Tiles light up in this order, going around the cube with the middle one last
const tiles = [
  [-1, 1],
  [0, 1],
  [1, 1],
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, -1],
  [-1, 0],
  [0, 0],
];
export const TILE_COUNT = tiles.length;

interface LandingPadProps {
  player: TwistyPlayer | null;
  /** The color of each tile, or undefined while it is off */
  colors: (string | undefined)[];
  /** Makes the tiles answer as the cube touches down */
  landed: boolean;
}

function LandingPad({ player, colors, landed }: LandingPadProps) {
  const [view, setView] = useState<View>(START_VIEW);

  // Turns the pad with the cube when someone drags it
  useEffect(() => {
    if (!player) return;
    const { orbitCoordinates } = player.experimentalModel.twistySceneModel;
    orbitCoordinates.addFreshListener(setView);
    return () => orbitCoordinates.removeFreshListener(setView);
  }, [player]);

  const project = createProjection(view);
  const shape = (x: number, z: number, size: number, y: number) =>
    roundedSquare(x, z, size).map(([px, pz]) => project(px, y, pz));

  return (
    <svg
      className={classes.pad}
      viewBox="-1 -1 2 2"
      // Seen from underneath, the pad would cover the cube
      style={{ opacity: Math.min(1, Math.max(0, (view.latitude - 4) / 12)) }}
      data-landed={landed || undefined}
      aria-hidden
    >
      {tiles.map(([column, row], index) => {
        const [x, z] = [column * (TILE + TILE_GAP), row * (TILE + TILE_GAP)];
        const top = shape(x, z, TILE, PAD_TOP);
        const bottom = shape(x, z, TILE, PAD_TOP - PAD_DEPTH);
        return (
          <g
            key={index}
            className={classes.tile}
            data-lit={colors[index] ? true : undefined}
            style={
              {
                "--tile": colors[index],
                "--delay": `${Math.hypot(column, row) * 80 + 260}ms`,
              } as CSSProperties
            }
          >
            <path
              className={classes.edge}
              d={toPath(outline([...top, ...bottom]))}
            />
            <path className={classes.top} d={toPath(top)} />
          </g>
        );
      })}
      <path className={classes.shadow} d={toPath(shape(0, 0, 1, PAD_TOP))} />
    </svg>
  );
}

export default LandingPad;
