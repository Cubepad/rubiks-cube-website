import { useState } from "react";
import { ActionIcon, Button, Group, SegmentedControl } from "@mantine/core";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import {
  useCubePlayer,
  useCurrentMove,
  usePlayback,
  type CubeOptions,
} from "./useCubePlayer";
import classes from "./LessonPlayer.module.css";

interface LessonPlayerProps extends CubeOptions {
  width?: number;
  height?: number;
}

const FORWARDS = 1;
const BACKWARDS = -1;

function LessonPlayer({
  alg = "",
  speed = 0.8,
  width = 300,
  height,
  ...options
}: LessonPlayerProps) {
  const [speedFactor, setSpeedFactor] = useState("1");
  const { containerRef, player } = useCubePlayer({
    ...options,
    alg,
    speed: speed * Number(speedFactor),
  });
  const { playing, atStart, atEnd } = usePlayback(player);
  const currentMove = useCurrentMove(player);
  const moves = alg.split(/\s+/).filter(Boolean);

  const step = (direction: number) =>
    player?.controller.animationController.play({
      direction,
      untilBoundary: "move",
      autoSkipToOtherEndIfStartingAtBoundary: false,
    });

  return (
    <div className={classes.player}>
      <div ref={containerRef} className={classes.cube} style={{ width, height }} />

      {moves.length > 0 && (
        <>
          <ol className={classes.moves} style={{ width }} aria-label="Moves">
            {moves.map((move, index) => (
              <li
                key={index}
                className={classes.move}
                data-done={index < currentMove || undefined}
                aria-current={index === currentMove ? "step" : undefined}
              >
                {move}
              </li>
            ))}
          </ol>

          <Group gap="xs" justify="center" wrap="nowrap">
            <ActionIcon
              variant="light"
              radius="md"
              size={36}
              aria-label="Previous move"
              disabled={atStart}
              onClick={() => step(BACKWARDS)}
            >
              <IconChevronLeft size={20} />
            </ActionIcon>
            <Button
              variant="light"
              radius="md"
              miw={86}
              px="md"
              onClick={() => (playing ? player?.pause() : player?.play())}
            >
              {playing ? "Pause" : "Play"}
            </Button>
            <ActionIcon
              variant="light"
              radius="md"
              size={36}
              aria-label="Next move"
              disabled={atEnd}
              onClick={() => step(FORWARDS)}
            >
              <IconChevronRight size={20} />
            </ActionIcon>
            <Button
              variant="outline"
              radius="md"
              px="md"
              onClick={() => player?.jumpToStart()}
            >
              Reset
            </Button>
          </Group>

          <SegmentedControl
            size="xs"
            radius="md"
            aria-label="Speed"
            value={speedFactor}
            onChange={setSpeedFactor}
            data={[
              { value: "0.5", label: "0.5x" },
              { value: "1", label: "1x" },
              { value: "2", label: "2x" },
            ]}
          />
        </>
      )}
    </div>
  );
}

export default LessonPlayer;
