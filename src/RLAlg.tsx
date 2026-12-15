import LessonSection, { type LessonCase } from "./LessonSection";

const steps: LessonCase[] = [
  {
    alg: "R U R' U'",
    setupAlg: "z2",
    description: "Right Algorithm",
    detailedExplanation: [
      "Turn the right face clockwise (R).",
      "Turn the top face clockwise (U).",
      "Turn the right face counterclockwise (R').",
      "Turn the top face counterclockwise (U').",
      "This helps position a corner piece correctly into its place.",
    ],
  },
  {
    alg: "L' U' L U",
    setupAlg: "z2",
    description: "Left Algorithm",
    detailedExplanation: [
      "Turn the left face counterclockwise (L').",
      "Turn the top face counterclockwise (U').",
      "Turn the left face clockwise (L).",
      "Turn the top face clockwise (U).",
      "This is for placing a corner piece correctly on the left side.",
    ],
  },
];

function RLAlg() {
  return (
    <LessonSection
      title="Two patterns to learn first"
      intro="Before solving the rest of the cube, you need to learn these two important algorithms."
      cases={steps}
    />
  );
}

export default RLAlg;
