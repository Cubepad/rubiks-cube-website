export type PracticeStep = "cross" | "edges" | "corners";

export interface PracticeCase {
  id: string;
  step: PracticeStep;
  name: string;
  /** What gives the case away */
  hint: string;
  alg: string;
}

const SUNE = "R U R' U R U2 R'";
const NIKLAS = "R U' L' U R' U' L U";
// Twists two corners and moves nothing else
const TWIST = "R U R' U R U2 R' L' U' L U' L' U2 L";

export const practiceCases: PracticeCase[] = [
  {
    id: "line",
    step: "cross",
    name: "Line",
    hint: "The yellow edges on top make a line from left to right.",
    alg: "F R U R' U' F'",
  },
  {
    id: "l-shape",
    step: "cross",
    name: "L shape",
    hint: "The yellow edges on top make an L at the back and left.",
    alg: "F R U R' U' R U R' U' F'",
  },
  {
    id: "dot",
    step: "cross",
    name: "Dot",
    hint: "Only the yellow center is showing, with no yellow edges on top.",
    alg: "F R U R' U' F' U2 F R U R' U' R U R' U' F'",
  },
  {
    id: "edges-across",
    step: "edges",
    name: "Matching edges across from each other",
    hint: "The cross is done, and the left and right edges match their centers.",
    alg: `${SUNE} U' ${SUNE}`,
  },
  {
    id: "edges-together",
    step: "edges",
    name: "Matching edges next to each other",
    hint: "The cross is done, and the back and right edges match their centers.",
    alg: `${SUNE} U`,
  },
  {
    id: "one-corner",
    step: "corners",
    name: "One corner in place",
    hint: "The edges are done, and only the front left corner belongs where it is, even if it's twisted.",
    alg: NIKLAS,
  },
  {
    id: "no-corners",
    step: "corners",
    name: "No corners in place",
    hint: "The edges are done, but every corner belongs somewhere else.",
    alg: "R U' L' U R' U' L U2 R U' L' U R' U' L",
  },
];

const pick = <T>(items: T[]) => items[Math.floor(Math.random() * items.length)];

function shuffle<T>(items: T[]) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Undoes an algorithm: its moves backwards, each turned the other way
const invert = (alg: string) =>
  alg
    .split(" ")
    .reverse()
    .map((move) => {
      if (move.endsWith("2")) return move;
      return move.endsWith("'") ? move.slice(0, -1) : `${move}'`;
    })
    .join(" ");

const turns = [
  ["", ""],
  ["U", "U'"],
  ["U2", "U2"],
  ["U'", "U"],
];

// The same algorithm from a random side of the cube
function fromAnySide(alg: string) {
  const [before, after] = pick(turns);
  return `${before} ${alg} ${after}`;
}

// What the cube looks like once the case is solved. It only mixes up pieces that
// the step leaves for later, so the case stays the same but looks different.
const finished: Record<PracticeStep, () => string> = {
  cross: () => [SUNE, NIKLAS, SUNE].map(fromAnySide).join(" "),
  edges: () => [NIKLAS, TWIST, NIKLAS].map(fromAnySide).join(" "),
  corners: () => [TWIST, TWIST].map(fromAnySide).join(" "),
};

export interface PracticeQuestion {
  answer: PracticeCase;
  options: PracticeCase[];
  setupAlg: string;
}

const OPTION_COUNT = 4;

/** Makes a question, favoring cases that were missed and never repeating one */
export function createQuestion(
  step: PracticeStep | "all",
  missed: Record<string, number> = {},
  previous?: string
): PracticeQuestion {
  const choices = practiceCases
    .filter((item) => step === "all" || item.step === step)
    .filter(({ id }) => id !== previous)
    .flatMap((item) =>
      Array<PracticeCase>(1 + (missed[item.id] ?? 0) * 2).fill(item)
    );
  const answer = pick(choices);

  // The other cases of the same step are the ones worth telling apart
  const others = shuffle(practiceCases.filter((item) => item !== answer)).sort(
    (a, b) => Number(b.step === answer.step) - Number(a.step === answer.step)
  );

  return {
    answer,
    options: shuffle([answer, ...others.slice(0, OPTION_COUNT - 1)]),
    setupAlg: `z2 ${finished[answer.step]()} ${invert(answer.alg)}`
      .replace(/\s+/g, " ")
      .trim(),
  };
}
