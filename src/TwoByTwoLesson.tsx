import type { CSSProperties } from "react";
import { Anchor } from "@mantine/core";
import { Link } from "react-router";
import LessonSection, { type LessonCase } from "./LessonSection";
import MoreLinks from "./MoreLinks";
import Section from "./Section";
import classes from "./LessonPage.module.css";

const steps = [
  { id: "white-layer", title: "White layer", color: "#ffffff" },
  { id: "place-corners", title: "Yellow corners in place", color: "#ff9838" },
  { id: "twist-corners", title: "Twist to finish", color: "#ffd84a" },
];

// Grays out every corner except the ones the case is about
const showOnly = (corners: string) =>
  `EDGES:------------,CORNERS:${corners},CENTERS:------`;

// Each case adds a corner to the layer the one before it left
const whiteLayer: LessonCase[] = [
  {
    alg: "R U R' U'",
    setupAlg:
      "z2 R U R' U R U2 R' U R U' L' U R' U' L U U' L' U L y2 U' U R U' R' U R U' R' U R U' R' y' U U R U' R'",
    mask: showOnly("II--IIII"),
    description: "Case 1: White faces right",
    detailedExplanation: [
      "Do the righty moves once (R U R' U').",
      "The corner drops in next to your first one, and the colors on the front match.",
    ],
  },
  {
    alg: "R U R' U' R U R' U' R U R' U'",
    setupAlg:
      "z2 R U R' U R U2 R' U R U' L' U R' U' L U U' L' U L y2 U' U R U' R' U R U' R' U R U' R'",
    mask: showOnly("I---IIII"),
    description: "Case 2: White faces up",
    detailedExplanation: [
      "Do the righty moves three times.",
      "The corner goes in and out along the way, and ends up in its spot the right way around.",
    ],
  },
  {
    alg: "y L' U' L U z2",
    setupAlg: "z2 R U R' U R U2 R' U R U' L' U R' U' L U U' L' U L y'",
    mask: showOnly("----IIII"),
    description: "Case 3: White faces you",
    detailedExplanation: [
      "Turn the whole cube so its right side faces you (y). The corner and its spot are now on your left.",
      "Do the lefty moves once (L' U' L U).",
      "In this example that was the last corner. Flip the cube over (z2) to see the finished white layer.",
    ],
  },
];

const placeCorners: LessonCase[] = [
  {
    alg: "R U' L' U R' U' L U",
    setupAlg: "z2 U R U R' U R U2 R' L' U' L U' L' U2 L U' U' L' U R U' L U R'",
    description: "Case 1: One corner is in place",
    detailedExplanation: [
      "Turn the whole cube so the corner that's in place is at the front left. Here it's the red, green and yellow one, between the red and green sides.",
      "Do the Niklas moves (R U' L' U R' U' L U).",
      "If the other three still aren't in place, do the same moves once more without turning anything.",
      "The top still looks mixed up, and that's fine. The corners are in place, and Step 3 twists them.",
    ],
  },
  {
    alg: "R U' L' U R' U' L U U y2 R U' L' U R' U' L U",
    setupAlg:
      "z2 U R U R' U R U2 R' L' U' L U' L' U2 L U' U' L' U R U' L U R' y2 U' U' L' U R U' L U R'",
    description: "Case 2: You only ever find two",
    detailedExplanation: [
      "The two corners in place are diagonal from each other, however you turn the top. Do the Niklas moves from any side.",
      "Turn the top until just one corner is in place, then turn the whole cube to hold it at the front left.",
      "Carry on with the Niklas moves, like in Case 1.",
    ],
  },
];

const twistCorners: LessonCase[] = [
  {
    alg: "z2 R U R' U' R U R' U' R U R' U' R U R' U' D R U R' U' R U R' U' D'",
    setupAlg: "z2 U R U R' U R U2 R' L' U' L U' L' U2 L U'",
    description: "Righty, two at a time",
    detailedExplanation: [
      "Flip the cube over (z2) so the yellow side is at the bottom. Hold it this way until the end.",
      "Put a corner that doesn't have yellow at the bottom in the bottom right.",
      "Do the righty moves twice. If yellow still isn't at the bottom, do them twice more.",
      "Turn only the bottom layer (D) to bring the next twisted corner to the same spot, and repeat.",
      "When every corner is done, turn the bottom layer until the sides line up.",
    ],
  },
];

function TwoByTwoLesson() {
  return (
    <>
      <Section
        main
        title="Solving the 2x2"
        intro={
          <>
            A 2x2 is a 3x3 with only the corners, so three short steps solve it.
            If you can't read moves like R and U' yet, start with{" "}
            <Anchor component={Link} to="/cube-basics" inherit fw={500}>
              Cube Basics
            </Anchor>
            .
          </>
        }
      >
        <nav className={classes.stages} aria-label="Steps">
          {steps.map(({ id, title, color }, index) => (
            <a key={id} href={`#${id}`} className={classes.stage}>
              <span
                className={classes.sticker}
                style={{ "--color": color } as CSSProperties}
              >
                {index + 1}
              </span>
              <span className={classes.stageTitle}>{title}</span>
            </a>
          ))}
        </nav>
      </Section>

      <LessonSection
        id={steps[0].id}
        color={steps[0].color}
        size={2}
        title="Step 1: Build the white layer"
        intro="Pick any white corner and hold it at the bottom left, with white underneath. The next corner goes to its right: find the white corner that shares the color on the front, and turn the top until it's right above that spot. Then see which way its white side faces. After each one, turn the whole cube so the next spot is at the bottom right. Corners that don't matter yet are gray here."
        cases={whiteLayer}
        note="Is the corner you need already at the bottom, but in the wrong spot or twisted? Hold it at the bottom right and do the righty moves once to bring it up."
      />
      <LessonSection
        id={steps[1].id}
        color={steps[1].color}
        size={2}
        title="Step 2: Put the yellow corners in place"
        intro="Keep white at the bottom. A yellow corner is in place when its other two colors are the ones on the two sides it touches, even if it's twisted. Turn the top layer until just one corner is in place, or all four."
        cases={placeCorners}
        note="All four in place already? Go straight to Step 3."
      />
      <LessonSection
        id={steps[2].id}
        color={steps[2].color}
        size={2}
        title="Step 3: Twist the yellow corners"
        intro="Every corner is where it belongs, and some just need a twist. The rest of the cube will look scrambled while you do this. Keep going, because it all comes back with the last corner."
        cases={twistCorners}
        speed={1.2}
      />

      <MoreLinks
        previous={{
          label: "Before this",
          title: "Cube basics",
          link: "/cube-basics",
        }}
        next={{
          label: "Ready for the 3x3?",
          title: "White cross",
          link: "/3x3/cross",
        }}
      />
    </>
  );
}

export default TwoByTwoLesson;
