// The three stages of a solve, shared by the home page and the lessons
export const stages = [
  {
    title: "White cross",
    text: "Bring the four white edges together around the white center. There's nothing to memorize here: you look for each edge and work out how to bring it home.",
    link: "/3x3/cross",
    action: "Learn the white cross",
    color: "#ffffff",
    glow: { light: "#9dbcff", dark: "#cfd9f5" },
    alg: "F L' U F' L' U' R U D F' R F",
  },
  {
    title: "First two layers",
    text: "Flip the cube over and fill in the corners, then the edges around the middle. Two short patterns, one for each hand, do most of the work.",
    link: "/3x3/lbl",
    action: "Learn the first two layers",
    color: "#4ccb7f",
    glow: { light: "#63dc93", dark: "#37b56c" },
    alg: "z2 R U2 R' L U2 L' R U2 R' F' U2 F U2 B U B' U2 F U2 F' U F U' F'",
  },
  {
    title: "Last layer",
    text: "Turn the top yellow and put the last pieces in order. You check what the cube looks like, then use the sequence that matches.",
    link: "/3x3/last-layer",
    action: "Learn the last layer",
    color: "#ffd84a",
    glow: { light: "#ffd23d", dark: "#f0bd2c" },
    alg: "R U R' U R U2 R' U' R U' L' U R' U' L F U R U' R' F' U'",
  },
];

export const scramble =
  "R' F' B2 R2 D' U R B' F2 R' B F B2 D B2 D' R2 B' F2 R2";

// What the cube has been through before a stage starts
export const setupFor = (stage: number) =>
  [scramble, ...stages.slice(0, stage).map(({ alg }) => alg)].join(" ");

// The one lesson about a smaller cube
export const twoByTwo = {
  title: "The 2x2",
  text: "A 2x2 is a 3x3 with only the corners. One lesson solves it, using moves you'll see again on the 3x3, so it's a good first cube too.",
  link: "/2x2",
  color: "#ff9838",
  glow: { light: "#ffb36b", dark: "#f08a35" },
  alg: "U L F2 U' F' R F U2 F2 L' F'",
  setupAlg: "F L F2 U2 F' R' F U F2 L' U'",
  size: 2,
} as const;
