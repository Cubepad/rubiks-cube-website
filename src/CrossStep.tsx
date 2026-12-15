import LessonSection, { type LessonCase } from "./LessonSection";
import { scramble } from "./stages";

const steps: Omit<LessonCase, "setupAlg">[] = [
  {
    alg: "",
    description: "Understanding the Cross",
    detailedExplanation: [
      "Solving the cross is the first step in solving the Rubik's Cube. It involves aligning four edge pieces that share the same color as the center of the bottom face (typically white) with their corresponding center pieces on the sides.",
      "Think of the cross as the foundation for solving the rest of the cube. Once the cross is solved, the cube becomes easier to navigate because key pieces are in their correct positions.",
      "The goal is to form a 'plus' sign with the white edges around the white center on the bottom face while also ensuring the other side colors of these edge pieces match their respective centers.",
      "To achieve this, you'll use simple moves to position and orient the edges one at a time, keeping the cube organized as you go.",
    ],
  },

  {
    alg: "F L' U",
    description: "Position and insert the first white edge",
    detailedExplanation: [
      "Start by holding the cube with the white center on the top.",
      "Look for the white-blue edge piece. In this case, it's the bottom edge on the green side.",
      "Turn the front face clockwise (F) and then the left side up (L') to align the white-blue edge with the white center.",
      "Finally, turn the top face clockwise (U) to bring the edge to the blue center.",
      "Remember, this can be done with any color and doesn’t have to start with blue.",
    ],
  },
  {
    alg: "F' L'",
    description: "Insert the second white edge",
    detailedExplanation: [
      "Now, let's focus on the white-orange edge. It's currently in the top layer.",
      "Turn the front face counterclockwise (F') to bring the edge down to the middle layer.",
      "Turn the left face counterclockwise (L') to align it with the orange and white center.",
    ],
  },
  {
    alg: "U' R U",
    description: "The third white edge",
    detailedExplanation: [
      "Notice how we can move the green white edge up by turning the right face clockwise (R), but the cross won't be in the right order.",
      "We can also see that the order of the cross is orange, then green.",
      "So, we can turn the top layer counterclockwise (U') to make sure the edge can be inserted with the correct orientation.",
      "Then, we insert the green edge by turning the right face clockwise (R).",
      "Finally, we move the top layer back to the right position by turning it clockwise (U).",
    ],
  },
  {
    alg: "D F' R F",
    description: "Complete the white cross",
    detailedExplanation: [
      "For the last edge (white-red), we need to bring it to the middle layer and then insert it.",
      "First, we can bring it in front of us by turning the bottom layer clockwise (D).",
      "Then, we can bring it to the middle layer by turning the front face counterclockwise (F'). This will move one of the white edges, but we will reinsert it.",
      "We can insert the red edge now by turning the right face clockwise (R).",
      "Finally, move the white green edge back by turning the front clockwise (F).",
      "Once you're done, flip the cube so that the white center is on the bottom, and all the white edges should be forming a cross, and each edge should match the center color on its side.",
    ],
  },
];

// Each step starts from where the last one left the cube
const cases = steps.map((step, index) => ({
  ...step,
  setupAlg: [scramble, ...steps.slice(0, index).map(({ alg }) => alg)].join(
    " "
  ),
}));

// Both sides of the four white edges, and the centers they have to match
const crossPieces = "EDGES:----IIIIIIII,CORNERS:IIIIIIII,CENTERS:------";

function CrossStep() {
  return (
    <LessonSection
      title="One edge at a time"
      intro="Follow this cube from fully scrambled to a finished cross."
      cases={cases}
      inOrder
      focus={{ label: "Only show the cross pieces", mask: crossPieces }}
    />
  );
}

export default CrossStep;
