import LessonSection, { type LessonCase } from "./LessonSection";

const edgeScrambleRight =
  "F2 U B2 D2 U' F2 D2 B2 R2 D B2 U' L D L2 F2 R D' U B z2 y2 F' L R' D R' D U2 L' U' L R U R' y' U2 L' U' L y L' U' L y R U' R' U R U R' y2 U2";
const edgeScrambleLeft =
  "F2 U B2 D2 U' F2 D2 B2 R2 D B2 U' L D L2 F2 R D' U B z2 y2 F' L R' D R' D U2 L' U' L R U R' y' U2 L' U' L y L' U' L y R U' R' U R U R' y2 U2 U R U R' U' y L' U' L y2 L' U' L U F U F' y U";
const edgeScrambleNoYellow =
  "F2 U B2 D2 U' F2 D2 B2 R2 D B2 U' L D L2 F2 R D' U B z2 y2 F' L R' D R' D U2 L' U' L R U R' y' U2 L' U' L y L' U' L y R U' R' U R U R' y2 U2 U R U R' U' y L' U' L y2 L' U' L U F U F' y U U R U R' U' y L' U' L y2 L' U' L U F U F' y U";

const edgeSteps: LessonCase[] = [
  {
    alg: "U R U R' U' y L' U' L",
    setupAlg: edgeScrambleRight,
    description: "Edge goes right",
    detailedExplanation: [
      "Turn the top layer clockwise (U).",
      "Perform the righty algorithm (R U R' U').",
      "Insert the white corner piece back to its spot. (L' U' L)",
    ],
  },
  {
    alg: "U' L' U' L U y' R U R' U'",
    setupAlg: edgeScrambleLeft,
    description: "Edge goes left",
    detailedExplanation: [
      "Turn the top layer counterclockwise (U').",
      "Perform the lefty algorithm (L' U' L U).",
      "Insert the white corner piece back to its spot. (R U R' U')",
    ],
  },
  {
    alg: "U R U R' U' y L' U' L U2 y' R U R' U' y L' U' L",
    setupAlg: edgeScrambleNoYellow,
    description: "No top-layer edges without yellow",
    detailedExplanation: [
      "Locate an incorrect edge in the middle layer that doesn’t match its center pieces.",
      "Hold the cube so the incorrect edge is on the right side of the middle layer.",
      "Perform the righty algorithm (R U R' U').",
      "Insert the white corner piece back to its spot. (L' U' L)",
      "Look for the correct edge in the top layer that matches the colors of the centers.",
      "Follow the steps for the edge going to the left or to the right.",
    ],
  },
];

function F2LEdges() {
  return (
    <LessonSection
      title="Solving the Second Layer's Edges"
      intro="After solving the corners, follow these steps to solve the edges of the first two layers."
      cases={edgeSteps}
    />
  );
}

export default F2LEdges;
