import LessonSection, { type LessonCase } from "./LessonSection";

const scramble =
  "R' F' B2 R2 D' U R B' F2 R' B F B2 D B2 D' R2 B' F2 R2 F L' U F' L' U' R U D F' R F z2 y2 L' U' L y2";

const steps: LessonCase[] = [
  {
    alg: "U' R U R' U'",
    setupAlg: scramble,
    description: "Case 1: White faces right",
    detailedExplanation: [
      "Hold the corner to the right (in this case it's the orange green corner).",
      "Perform one Righty Algorithm to solve the corner.",
    ],
  },
  {
    alg: "U' L' U' L U",
    setupAlg: scramble,
    description: "Case 2: White faces left",
    detailedExplanation: [
      "Hold the corner to the left (in this case it's the red green corner).",
      "Perform one Lefty Algorithm to solve the corner.",
    ],
  },
  {
    alg: "R U R' U' R U R' U' R U R' U'",
    setupAlg:
      "R' F' B2 R2 D' U R B' F2 R' B F B2 D B2 D' R2 B' F2 R2 F L' U F' L' U' R U D F' R F z2 y2 U", // Different setup alg for the third case
    description: "Case 3: White faces up",
    detailedExplanation: [
      "Hold the corner to the right (in this case it's the red blue corner).",
      "Perform the Righty Algorithm three times to solve the corner.",
    ],
  },
];

function RLExplanation() {
  return (
    <LessonSection
      title="Using Righty and Lefty Algorithms"
      intro="Learn how to position the white corners correctly using the righty and lefty algorithms."
      cases={steps}
      note="If no white corners are in the top layer, find a white corner in the bottom layer, hold it to the right, and perform a Righty Algorithm."
    />
  );
}

export default RLExplanation;
