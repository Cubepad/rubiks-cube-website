import LessonSection, { type LessonCase } from "./LessonSection";

const finalScramble =
  "z2 y x' R U' R' D R U R' D' R U R' D R U' R' D' x U F R U R' U' R U R' U' R U R' U' F'";

const finalSteps: LessonCase[] = [
  {
    alg: "z2 R U R' U' R U R' U' R U R' U' R U R' U' D R U R' U' R U R' U' D R U R' U' R U R' U' R U R' U' R U R' U' D R U R' U' R U R' U'",
    setupAlg: finalScramble,
    description: "Righty Algorithm",
    detailedExplanation: [
      "Flip the cube over so the yellow face is at the bottom.",
      "Position an unsolved yellow corner in the bottom-right slot.",
      "Perform the Righty Algorithm (either 2 or 4 times) until that yellow corner is correctly oriented.",
      "Turn the bottom layer (not the entire cube!) to bring the next unsolved yellow corner to the bottom-right position.",
      "Repeat this process for all four corners until the yellow face is complete.",
    ],
  },
];

function FinalStep() {
  return (
    <LessonSection
      title="Final Step: Solving the Yellow Corners"
      intro="The last step is to fix the corners and complete the cube! This part requires attention to detail, so follow each move carefully, and don't worry if the cube appears messy during the process. As long as you focus on one corner at a time, everything will fall into place."
      cases={finalSteps}
      speed={1.2}
    />
  );
}

export default FinalStep;
