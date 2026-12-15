import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import MoreLinks from "./MoreLinks";
import Section from "./Section";
import { stages } from "./stages";
import classes from "./LessonPage.module.css";

interface LessonPageProps {
  /** Which of the three stages this is, counting from 0 */
  stage: number;
  title: string;
  intro: string;
  children: ReactNode;
}

function LessonPage({ stage, title, intro, children }: LessonPageProps) {
  const previous = stages[stage - 1];
  const next = stages[stage + 1];

  return (
    <div style={{ "--lesson-color": stages[stage].color } as CSSProperties}>
      <Section main title={title} intro={intro}>
        <nav className={classes.stages} aria-label="Lessons">
          {stages.map(({ link, title, color }, index) => (
            <Link
              key={link}
              to={link}
              className={classes.stage}
              aria-current={index === stage ? "page" : undefined}
            >
              <span
                className={classes.sticker}
                style={{ "--color": color } as CSSProperties}
              >
                {index + 1}
              </span>
              <span className={classes.stageTitle}>{title}</span>
            </Link>
          ))}
        </nav>
      </Section>

      {children}

      <MoreLinks
        previous={
          previous
            ? { label: "Previous lesson", ...previous }
            : {
                label: "Before this",
                title: "Cube basics",
                link: "/cube-basics",
              }
        }
        next={
          next
            ? { label: "Next lesson", ...next }
            : {
                label: "Make it stick",
                title: "Practice the cases",
                link: "/practice",
              }
        }
      />
    </div>
  );
}

export default LessonPage;
