import { useRef, useState } from "react";
import {
  Anchor,
  Button,
  Text,
  Title,
  useComputedColorScheme,
} from "@mantine/core";
import { useMotionValueEvent, useTransform } from "motion/react";
import { Link } from "react-router";
import CubeOnPad from "./CubeOnPad";
import Glow from "./Glow";
import HomeLinks from "./HomeLinks";
import { TILE_COUNT } from "./LandingPad";
import { scramble, stages } from "./stages";
import { useCubePlayer } from "./useCubePlayer";
import { useScrollSolve } from "./useScrollSolve";
import classes from "./Home.module.css";

const stageAlgs = stages.map((stage) => stage.alg);
const solution = stageAlgs.join(" ");

// The glow before the solve starts, then after each stage
const glowColors = {
  light: ["#4c86fb", ...stages.map(({ glow }) => glow.light)],
  dark: ["#4c86fb", ...stages.map(({ glow }) => glow.dark)],
};

// How far the cube rises off the pad while its sides turn
const LIFT = 10;

function tileColors(lit: number) {
  const stage = Math.floor(lit / TILE_COUNT);
  return Array.from({ length: TILE_COUNT }, (_, tile) =>
    tile < lit % TILE_COUNT ? stages[stage].color : stages[stage - 1]?.color
  );
}

function Home() {
  const stagesRef = useRef<HTMLOListElement>(null);
  const colorScheme = useComputedColorScheme("light");
  const { containerRef, player, ready } = useCubePlayer({
    alg: solution,
    setupAlg: scramble,
  });
  const progress = useScrollSolve(player, stagesRef, stageAlgs);

  const glow = useTransform(progress, [0, 1, 2, 3], glowColors[colorScheme]);
  const lift = useTransform(progress, (value) => {
    const fromLanding = Math.abs(value - Math.round(value));
    return `${-LIFT * Math.min(1, fromLanding * 9)}%`;
  });

  const [litTiles, setLitTiles] = useState(0);
  useMotionValueEvent(progress, "change", (value) =>
    setLitTiles(
      Math.min(
        stages.length * TILE_COUNT,
        Math.max(0, Math.floor(value * TILE_COUNT + 0.01))
      )
    )
  );

  return (
    <>
      <div className={classes.solve}>
        <div className={classes.glowTrack}>
          <Glow color={glow} />
        </div>

        <div className={classes.frame}>
          <section className={classes.hero}>
            <Title className={classes.heroTitle}>
              Your <span className={classes.accent}>Landing Pad</span> For
              Rubik's Cube Mastery
            </Title>
            <Text className={classes.lead}>
              Learn to solve the cube in three stages, with every turn shown on
              screen. Scroll down to watch one get solved.
            </Text>
            <div className={classes.heroActions}>
              <Button component={Link} to="/cube-basics" size="lg" radius={12}>
                Get started
              </Button>
              <Button
                component={Link}
                to="/tutorials"
                size="lg"
                radius={12}
                variant="default"
              >
                See the lessons
              </Button>
            </div>
          </section>

          <div className={classes.cubeTrack}>
            <div className={classes.cover} />
            <div className={classes.cubeSticky}>
              <div className={classes.cubeBox}>
                <CubeOnPad
                  containerRef={containerRef}
                  player={player}
                  ready={ready}
                  colors={tileColors(litTiles)}
                  lift={lift}
                />
              </div>
            </div>
          </div>

          <ol className={classes.stages} ref={stagesRef}>
            {stages.map((stage, index) => (
              <li key={stage.title} className={classes.stage}>
                <span
                  className={classes.sticker}
                  style={{ backgroundColor: stage.color }}
                  aria-hidden
                >
                  {index + 1}
                </span>
                <Title order={2} className={classes.stageTitle}>
                  {stage.title}
                </Title>
                <Text className={classes.stageText}>{stage.text}</Text>
                <Anchor component={Link} to={stage.link} fw={500} size="lg">
                  {stage.action}
                </Anchor>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <HomeLinks />
    </>
  );
}

export default Home;
