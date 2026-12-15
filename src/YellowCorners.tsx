import LessonSection, { type LessonCase } from "./LessonSection";

const cornerScrambleNiklas = "z2 r U R' U' r' F R F'  r U R' U' r' F R F'";
const cornerScrambleCase1 =
  "z2 R U' R' U' R U R D R' U' R D' R' U2 R' U' R U2 R' U' R U' R' U2 R U R' U R U2' R' U' R U R' U R U2' R' x R' U R' D2 R U' R' D2 R2 x' ";
const cornerScrambleCase2 =
  "z2 R U' R' U' R U R D R' U' R D' R' U2 R' U' R U2 R' U' R U' R' U2 R U R' U R U2' R' U' R U R' U R U2' R'";

const cornerSteps: LessonCase[] = [
  {
    alg: "R U' L' U R' U' L U",
    setupAlg: cornerScrambleNiklas,
    description: "Niklas Algorithm",
    detailedExplanation: [
      "Move the right pair to the top and back (R U').",
      "Move the left pair to the top and back (L' U).",
      "Return the right pair to its place (R' U').",
      "Return the left pair to its place (L U).",
    ],
  },
  {
    alg: "R U' L' U R' U' L U U2 R U' L' U R' U' L U'",
    setupAlg: cornerScrambleCase1,
    description: "Case 1: No corners are correct",
    detailedExplanation: [
      "Perform the Niklas algorithm from any orientation.",
      "This should position one corner correctly.",
      "Follow the steps for Case 2.",
    ],
  },
  {
    alg: "U2 R U' L' U R' U' L U R U' L' U R' U' L U'",
    setupAlg: cornerScrambleCase2,
    description: "Case 2: One corner is correct",
    detailedExplanation: [
      "Hold the cube so the correct corner is at the front left.",
      "Perform the Niklas algorithm.",
      "If needed, repeat until all corners are correctly positioned.",
    ],
  },
];

function YellowCorners() {
  return (
    <LessonSection
      title="Solving the Yellow Corners"
      intro={`Now, we need to place the yellow corners in their correct positions. To adjust the corners, we'll use an algorithm called "Niklas."`}
      cases={cornerSteps}
    />
  );
}

export default YellowCorners;
