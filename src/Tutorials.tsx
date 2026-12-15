import type { CSSProperties } from "react";
import { Anchor } from "@mantine/core";
import { Link } from "react-router";
import CubeOnPad from "./CubeOnPad";
import { TILE_COUNT } from "./LandingPad";
import Section from "./Section";
import { setupFor, stages } from "./stages";
import { useCubePlayer } from "./useCubePlayer";
import classes from "./Tutorials.module.css";

// Shows the cube as it looks once the lesson is done, and plays how it got
// there when someone points at it
function StageLink({ stage }: { stage: number }) {
  const { title, text, link, color, alg } = stages[stage];
  const { containerRef, player, ready } = useCubePlayer({
    alg,
    setupAlg: setupFor(stage),
    speed: 3,
    dragInput: "none",
    startAtEnd: true,
  });

  return (
    <li className={classes.stage}>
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
        <span
          className={classes.sticker}
          style={{ "--color": color } as CSSProperties}
        >
          {stage + 1}
        </span>
        <h2 className={classes.title}>{title}</h2>
        <p className={classes.text}>{text}</p>
      </Link>
    </li>
  );
}

function Tutorials() {
  return (
    <Section
      main
      title="Tutorials"
      intro={
        <>
          Three lessons take a 3x3 from scrambled to solved. If you can't read
          moves like R and U' yet, start with{" "}
          <Anchor component={Link} to="/cube-basics" inherit fw={500}>
            Cube Basics
          </Anchor>
          .
        </>
      }
    >
      <ol className={classes.stages}>
        {stages.map(({ link }, index) => (
          <StageLink key={link} stage={index} />
        ))}
      </ol>
    </Section>
  );
}

export default Tutorials;
