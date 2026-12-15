import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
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
                style={{ backgroundColor: color }}
              >
                {index + 1}
              </span>
              <span className={classes.stageTitle}>{title}</span>
            </Link>
          ))}
        </nav>
      </Section>

      {children}

      <nav className={classes.more} aria-label="Next and previous">
        {previous ? (
          <Link to={previous.link} className={classes.moreLink}>
            <span>Previous lesson</span>
            <strong>{previous.title}</strong>
          </Link>
        ) : (
          <Link to="/cube-basics" className={classes.moreLink}>
            <span>Before this</span>
            <strong>Cube basics</strong>
          </Link>
        )}
        {next ? (
          <Link to={next.link} className={classes.moreLink}>
            <span>Next lesson</span>
            <strong>{next.title}</strong>
          </Link>
        ) : (
          <Link to="/practice" className={classes.moreLink}>
            <span>Make it stick</span>
            <strong>Practice the cases</strong>
          </Link>
        )}
      </nav>
    </div>
  );
}

export default LessonPage;
