import { useEffect, useState, type CSSProperties } from "react";
import { Anchor, Button, SegmentedControl } from "@mantine/core";
import { useLocalStorage } from "@mantine/hooks";
import { IconCheck, IconX } from "@tabler/icons-react";
import { Link } from "react-router";
import LessonPlayer from "./LessonPlayer";
import Section from "./Section";
import { createQuestion, type PracticeStep } from "./practiceCases";
import { stages } from "./stages";
import section from "./Section.module.css";
import classes from "./Practice.module.css";

const steps: { value: PracticeStep | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "cross", label: "Cross" },
  { value: "edges", label: "Edges" },
  { value: "corners", label: "Corners" },
];

function Practice() {
  const [step, setStep] = useState<PracticeStep | "all">("all");
  const [question, setQuestion] = useState(() => createQuestion("all"));
  const [chosen, setChosen] = useState<string | null>(null);
  // How often each case was missed, less the times it was right since
  const [missed, setMissed] = useState<Record<string, number>>({});
  const [score, setScore] = useState({ right: 0, total: 0, streak: 0 });
  const [bestStreak, setBestStreak] = useLocalStorage({
    key: "practiceBestStreak",
    defaultValue: 0,
  });

  const { answer, options, setupAlg } = question;
  const answered = chosen !== null;
  const correct = chosen === answer.id;

  const choose = (id: string) => {
    if (answered) return;
    const right = id === answer.id;
    const streak = right ? score.streak + 1 : 0;
    setChosen(id);
    setScore({
      right: score.right + Number(right),
      total: score.total + 1,
      streak,
    });
    setMissed({
      ...missed,
      [answer.id]: Math.max(0, (missed[answer.id] ?? 0) + (right ? -1 : 1)),
    });
    if (streak > bestStreak) setBestStreak(streak);
  };

  const ask = (nextStep: PracticeStep | "all") => {
    setStep(nextStep);
    setChosen(null);
    setQuestion(createQuestion(nextStep, missed, answer.id));
  };

  // The number keys pick an answer
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) {
        return;
      }
      const option = options[Number(event.key) - 1];
      if (option) choose(option.id);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <div style={{ "--lesson-color": stages[2].color } as CSSProperties}>
      <Section
        main
        title="Practice the last layer"
        intro={
          <>
            Look at the cube and pick the moves that solve the next step. If
            it's all new to you, start with the{" "}
            <Anchor component={Link} to="/3x3/last-layer" inherit fw={500}>
              last layer lesson
            </Anchor>
            .
          </>
        }
      >
        <div className={`${section.split} ${classes.split}`}>
          <div className={section.panel}>
            <LessonPlayer
              alg={answer.alg}
              setupAlg={setupAlg}
              revealed={answered}
            />
            {!answered && (
              <p className={classes.drag}>
                Drag the cube to see its other sides
              </p>
            )}
          </div>

          <div>
            <div className={classes.top}>
              <SegmentedControl
                radius={10}
                aria-label="What to practice"
                data={steps}
                value={step}
                onChange={(value) => ask(value as PracticeStep | "all")}
              />
              <p className={classes.score}>
                {score.total > 0 && (
                  <span>
                    {score.right} of {score.total} right
                  </span>
                )}
                {bestStreak > 0 && <span>Best streak {bestStreak}</span>}
              </p>
            </div>

            <h2 className={classes.question}>Which moves come next?</h2>

            <ol className={classes.options}>
              {options.map((option, index) => {
                const isAnswer = option.id === answer.id;
                const result = !answered
                  ? undefined
                  : isAnswer
                    ? "right"
                    : option.id === chosen
                      ? "wrong"
                      : "other";
                return (
                  <li key={option.id}>
                    <button
                      type="button"
                      className={classes.option}
                      data-result={result}
                      aria-disabled={answered}
                      onClick={() => choose(option.id)}
                    >
                      <span className={classes.marker}>
                        {result === "right" ? (
                          <IconCheck
                            size={18}
                            stroke={3}
                            aria-label="Correct"
                          />
                        ) : result === "wrong" ? (
                          <IconX
                            size={18}
                            stroke={3}
                            aria-label="Not this one"
                          />
                        ) : (
                          index + 1
                        )}
                      </span>
                      <span>
                        {option.alg}
                        {answered && (
                          <span className={classes.name}>{option.name}</span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div aria-live="polite">
              {answered && (
                <div className={classes.result}>
                  <p>
                    <strong>
                      {correct
                        ? score.streak > 2
                          ? `That's right, ${score.streak} in a row.`
                          : "That's right."
                        : "Not this time."}
                    </strong>{" "}
                    {answer.hint}
                  </p>
                  <Button
                    key={setupAlg}
                    size="md"
                    radius={12}
                    // Enter then goes straight on to the next one
                    ref={(button) => button?.focus({ preventScroll: true })}
                    onClick={() => ask(step)}
                  >
                    Next cube
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}

export default Practice;
