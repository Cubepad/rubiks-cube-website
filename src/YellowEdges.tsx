import LessonSection, { type LessonCase } from "./LessonSection";

const edgeScrambleSune = "z2 F R U R' U' R U R' U' R U R' U' F'";
const edgeScrambleCase1 =
  "z2 R U' R' U' R U R D R' U' R D' R' U2 R' U' R U2 R' U' R U' R' U2";
const edgeScrambleCase2 =
  "z2 R U' R' U' R U R D R' U' R D' R' U2 R' U' R U2 R' U' R U' R' U2 R U R' U R U2 R' y2 U2";

const edgeSteps: LessonCase[] = [
  {
    alg: "R U R' U R U2' R'",
    setupAlg: edgeScrambleSune,
    description: "Sune Algorithm",
    detailedExplanation: [
      "Lift the pair into the top layer (R U R').",
      "Rotate the top layer clockwise (U).",
      "Place the pair back in a new position (R U2' R').",
    ],
  },
  {
    alg: "R U R' U R U2' R' U' R U R' U R U2' R'",
    setupAlg: edgeScrambleCase1,
    description: "Case 1: Two correct edges are across from each other",
    detailedExplanation: [
      "Perform Sune from any starting position.",
      "Check the edges again — now two matching edges should be side by side.",
      "Follow the steps for Case 2.",
    ],
  },
  {
    alg: "U' R U R' U R U2' R' U2",
    setupAlg: edgeScrambleCase2,
    description: "Case 2: Two edges in correct order are next to each other",
    detailedExplanation: [
      "Hold the cube so that the matching edges are at the back and right.",
      "Perform the Sune Algorithm.",
      "This should align all four edges with their centers.",
    ],
  },
];

function YellowEdges() {
  return (
    <LessonSection
      title="Solving the Yellow Edges"
      intro={`Our goal is to place the yellow edge pieces in their correct positions so they match the center colors. To do this, we'll use an algorithm called "Sune," which helps reposition the edges.`}
      cases={edgeSteps}
      focus={{ label: "Only show the yellow edges", stickering: "Cross" }}
    />
  );
}

export default YellowEdges;
