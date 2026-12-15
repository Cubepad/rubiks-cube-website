import type { CSSProperties } from "react";
import { Anchor } from "@mantine/core";
import { Link } from "react-router";
import CubeOnPad from "./CubeOnPad";
import { TILE_COUNT } from "./LandingPad";
import Section from "./Section";
import { setupFor, stages, twoByTwo } from "./stages";
import { useCubePlayer } from "./useCubePlayer";
import classes from "./Tutorials.module.css";

interface LessonLinkProps {
  title: string;
  text: string;
  link: string;
  color: string;
  alg: string;
  setupAlg: string;
  size?: 2 | 3;
  /** Its place among lessons that follow each other */
  number?: number;
}

// Shows the cube as it looks once the lesson is done, and plays how it got
// there when someone points at it
function LessonLink({
  title,
  text,
  link,
  color,
  alg,
  setupAlg,
  size,
  number,
}: LessonLinkProps) {
  const { containerRef, player, ready } = useCubePlayer({
    size,
    alg,
    setupAlg,
    speed: 3,
    dragInput: "none",
    startAtEnd: true,
  });

  return (
    <Link
      to={link}
      className={classes.link}
      onPointerEnter={(event) => {
        // At the end already, so this plays it again from the start
        if (event.pointerType === "mouse") player?.play();
      }}
      onPointerLeave={() => player?.jumpToEnd()}
    >
      <div className={classes.cube}>
        <CubeOnPad
          containerRef={containerRef}
          player={player}
          ready={ready}
          colors={Array(TILE_COUNT).fill(color)}
        />
      </div>
      <div>
        {number && (
          <span
            className={classes.sticker}
            style={{ "--color": color } as CSSProperties}
          >
            {number}
          </span>
        )}
        <h2 className={classes.title}>{title}</h2>
        <p className={classes.text}>{text}</p>
      </div>
    </Link>
  );
}

function Tutorials() {
  return (
    <Section
      main
      title="Tutorials"
      intro={
        <>
          Three lessons take a 3x3 from scrambled to solved, and one more solves
          the 2x2. If you can't read moves like R and U' yet, start with{" "}
          <Anchor component={Link} to="/cube-basics" inherit fw={500}>
            Cube Basics
          </Anchor>
          .
        </>
      }
    >
      <ol className={classes.stages}>
        {stages.map((stage, index) => (
          <li key={stage.link} className={classes.stage}>
            <LessonLink
              {...stage}
              setupAlg={setupFor(index)}
              number={index + 1}
            />
          </li>
        ))}
      </ol>

      <div className={classes.single}>
        <LessonLink {...twoByTwo} />
      </div>
    </Section>
  );
}

export default Tutorials;
