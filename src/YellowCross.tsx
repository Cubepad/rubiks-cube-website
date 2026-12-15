import LessonSection, { type LessonCase } from "./LessonSection";

const crossScrambleLine =
  "z2 R U R' U R' U' R2 U' R' U R' U R U2 R U R' F' R U R' U' R' F R2 U' R' F R U R' U' R U R' U' F'";
const crossScrambleLShape =
  "z2 R U R' U R' U' R2 U' R' U R' U R U2 R U R' F' R U R' U' R' F R2 U' R' f U R U' R' f' U2";
const crossScrambleDot =
  "z2 R U R' U R' U' R2 U' R' U R' U R U2 R U R' F' R U R' U' R' F R2 U' R'  F R U R' U' F' f R U R' U' f' U";

const crossSteps: LessonCase[] = [
  {
    alg: "F R U R' U' F'",
    setupAlg: crossScrambleLine,
    description: "Line",
    detailedExplanation: [
      "Rotate the front face clockwise (F).",
      "Perform the righty algorithm (R U R' U').",
      "Rotate the front face counterclockwise (F').",
    ],
  },
  {
    alg: "F R U R' U' R U R' U' F'",
    setupAlg: crossScrambleLShape,
    description: "L Shape",
    detailedExplanation: [
      "Rotate the front face clockwise (F).",
      "Perform the righty algorithm twice (R U R' U' R U R' U').",
      "Rotate the front face counterclockwise (F').",
    ],
  },
  {
    alg: "F R U R' U' F' U2 F R U R' U' R U R' U' F'",
    setupAlg: crossScrambleDot,
    description: "Dot",
    detailedExplanation: [
      "Follow the steps for the 'Line' scenario first.",
      "Then follow the steps for the 'L Shape' scenario.",
    ],
  },
];

function YellowCross() {
  return (
    <LessonSection
      title="Creating the Yellow Cross"
      intro="The next goal is to form a yellow cross on the top face. If you already have a yellow cross, you can move on to the next step. Otherwise, focus only on the yellow edge pieces and follow one of these scenarios."
      cases={crossSteps}
    />
  );
}

export default YellowCross;
