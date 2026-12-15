import { useCallback, useEffect, useState } from "react";
import { Button } from "@mantine/core";
import CubeOnPad from "./CubeOnPad";
import Section from "./Section";
import { useCubePlayer } from "./useCubePlayer";
import keys from "./Key.module.css";
import section from "./Section.module.css";
import classes from "./CubeBasics.module.css";

interface NotationItem {
  move: string;
  description: string;
}

interface NotationCategory {
  title: string;
  description: string;
  notations: NotationItem[];
}

const notationCategories: NotationCategory[] = [
  {
    title: "Regular Face Turns",
    description: "Basic clockwise rotations of a single face of the cube.",
    notations: [
      { move: "R", description: "Right face clockwise" },
      { move: "L", description: "Left face clockwise" },
      { move: "U", description: "Upper face clockwise" },
      { move: "D", description: "Down face clockwise" },
      { move: "F", description: "Front face clockwise" },
      { move: "B", description: "Back face clockwise" },
    ],
  },
  {
    title: "Prime Moves",
    description:
      "Counterclockwise rotations of a single face, denoted by an apostrophe (').",
    notations: [
      { move: "R'", description: "Right face counterclockwise" },
      { move: "L'", description: "Left face counterclockwise" },
      { move: "U'", description: "Upper face counterclockwise" },
      { move: "D'", description: "Down face counterclockwise" },
      { move: "F'", description: "Front face counterclockwise" },
      { move: "B'", description: "Back face counterclockwise" },
    ],
  },
  {
    title: "Double Moves",
    description:
      "180-degree rotations of a single face, denoted by a '2' after the letter. Double Moves are considered a single move.",
    notations: [
      { move: "R2", description: "Right face 180 degrees" },
      { move: "L2", description: "Left face 180 degrees" },
      { move: "U2", description: "Upper face 180 degrees" },
      { move: "D2", description: "Down face 180 degrees" },
      { move: "F2", description: "Front face 180 degrees" },
      { move: "B2", description: "Back face 180 degrees" },
    ],
  },
  {
    title: "Wide Moves",
    description: "Moves that turn two layers of the cube at once.",
    notations: [
      { move: "Rw", description: "Right two layers clockwise" },
      { move: "Lw", description: "Left two layers clockwise" },
      { move: "Uw", description: "Upper two layers clockwise" },
      { move: "Dw", description: "Down two layers clockwise" },
      { move: "Fw", description: "Front two layers clockwise" },
      { move: "Bw", description: "Back two layers clockwise" },
    ],
  },
  {
    title: "Cube Rotations",
    description: "Rotations of the entire cube.",
    notations: [
      { move: "x", description: "Rotate the entire cube on R (Right)" },
      { move: "y", description: "Rotate the entire cube on U (Up)" },
      { move: "z", description: "Rotate the entire cube on F (Front)" },
    ],
  },
  {
    title: "Slice Moves",
    description: "Moves that only turn the middle layer of the cube.",
    notations: [
      { move: "M", description: "Middle slice, direction as L" },
      { move: "E", description: "Equatorial slice, direction as D" },
      { move: "S", description: "Standing slice, direction as F" },
    ],
  },
];

const notations = notationCategories.flatMap(({ notations }) => notations);

// The move for a key on the keyboard: R turns the right face, Shift+R turns it
// back the other way
function moveForKey({ key, shiftKey }: KeyboardEvent) {
  const letter = /^[xyz]$/i.test(key) ? key.toLowerCase() : key.toUpperCase();
  const move = shiftKey && /^[RLUDFB]$/.test(letter) ? `${letter}'` : letter;
  return notations.find((notation) => notation.move === move);
}

function CubeNotations() {
  const { containerRef, player, ready } = useCubePlayer({ speed: 1.2 });
  const [last, setLast] = useState<NotationItem | null>(null);

  const turn = useCallback(
    (notation: NotationItem) => {
      player?.experimentalAddMove(notation.move);
      setLast(notation);
    },
    [player]
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat)
        return;
      const notation = moveForKey(event);
      if (notation) turn(notation);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [turn]);

  return (
    <Section
      title="Rubik's Cube Move Notations"
      intro="Each face of the cube is represented by a letter, and specific symbols indicate how to rotate it. These notations are used to turn the cube and read algorithms. Press a key to try it."
    >
      <div className={section.split}>
        <div className={`${section.panel} ${classes.stickyPanel}`}>
          <div className={classes.cube}>
            <CubeOnPad
              containerRef={containerRef}
              player={player}
              ready={ready}
            />
          </div>
          <div className={classes.footer}>
            <span className={classes.last} aria-live="polite">
              {last ? (
                <>
                  <strong>{last.move}</strong>
                  {last.description}
                </>
              ) : (
                "Press a key to turn the cube"
              )}
            </span>
            <Button
              variant="default"
              radius={10}
              disabled={!last}
              onClick={() => {
                player?.experimentalModel.alg.set("");
                setLast(null);
              }}
            >
              Reset
            </Button>
          </div>
        </div>

        <div>
          {notationCategories.map(({ title, description, notations }) => (
            <div key={title} className={classes.category}>
              <h3 className={classes.categoryTitle}>{title}</h3>
              <p className={classes.text}>{description}</p>
              <div className={classes.keys}>
                {notations.map((notation) => (
                  <button
                    key={notation.move}
                    type="button"
                    className={`${keys.key} ${classes.key}`}
                    data-active={last?.move === notation.move || undefined}
                    aria-label={`${notation.move}, ${notation.description}`}
                    onClick={() => turn(notation)}
                  >
                    {notation.move}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <p className={classes.tip}>
            On a computer you can also type the letters, and hold Shift for the
            prime version.
          </p>
        </div>
      </div>
    </Section>
  );
}

export default CubeNotations;
