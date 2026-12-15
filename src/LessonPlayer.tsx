import { useEffect, useState } from "react";
import { ActionIcon, SegmentedControl, Tooltip } from "@mantine/core";
import {
  IconChevronLeft,
  IconChevronRight,
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
  IconRotate2,
} from "@tabler/icons-react";
import CubeOnPad from "./CubeOnPad";
import { TILE_COUNT } from "./LandingPad";
import {
  useCubePlayer,
  useCurrentMove,
  usePlayback,
  type CubeOptions,
} from "./useCubePlayer";
import keys from "./Key.module.css";
import classes from "./LessonPlayer.module.css";

const FORWARDS = 1;
const BACKWARDS = -1;

// The tiles light up as the moves are made
function litTiles(move: number, moveCount: number) {
  const lit = moveCount ? Math.round(((move + 1) / moveCount) * TILE_COUNT) : 0;
  return Array.from({ length: TILE_COUNT }, (_, tile) =>
    tile < lit ? "var(--lesson-color, #74a0ff)" : undefined
  );
}

interface LessonPlayerProps extends CubeOptions {
  /** Set to false to keep the moves secret. They play once it changes to true */
  revealed?: boolean;
}

function LessonPlayer({
  alg = "",
  speed = 0.8,
  revealed,
  ...options
}: LessonPlayerProps) {
  const [speedFactor, setSpeedFactor] = useState("1");
  const { containerRef, player, ready } = useCubePlayer({
    ...options,
    alg,
    speed: speed * Number(speedFactor),
  });
  const { playing, atStart, atEnd } = usePlayback(player);
  const currentMove = useCurrentMove(player);
  const moves = alg.split(/\s+/).filter(Boolean);

  useEffect(() => {
    if (revealed) player?.play();
  }, [revealed, player]);

  const step = (direction: number) =>
    player?.controller.animationController.play({
      direction,
      untilBoundary: "move",
      autoSkipToOtherEndIfStartingAtBoundary: false,
    });

  const playMove = async (index: number) => {
    if (!player) return;
    const { indexer, timestampRequest } = player.experimentalModel;
    const start = (await indexer.get()).indexToMoveStartTimestamp(
      index as never
    );
    if (playing) {
      player.pause();
      // The cube needs a moment to notice, or it would pause the next move too
      await new Promise(requestAnimationFrame);
    }
    timestampRequest.set(start);
    step(FORWARDS);
  };

  return (
    <div className={classes.player}>
      <div className={classes.cube}>
        <CubeOnPad
          containerRef={containerRef}
          player={player}
          ready={ready}
          colors={litTiles(currentMove, moves.length)}
        />
      </div>

      {moves.length > 0 && revealed !== false && (
        <>
          <div className={classes.controls}>
            <Tooltip label="Back to the start" radius="md">
              <ActionIcon
                variant="subtle"
                color="gray"
                radius={10}
                size={40}
                aria-label="Back to the start"
                onClick={() => player?.jumpToStart()}
              >
                <IconRotate2 size={20} />
              </ActionIcon>
            </Tooltip>

            <div className={classes.transport}>
              <ActionIcon
                variant="default"
                radius={10}
                size={40}
                aria-label="Previous move"
                disabled={atStart}
                onClick={() => step(BACKWARDS)}
              >
                <IconChevronLeft size={20} />
              </ActionIcon>
              <ActionIcon
                radius={10}
                w={64}
                h={40}
                aria-label={playing ? "Pause" : "Play"}
                onClick={() => (playing ? player?.pause() : player?.play())}
              >
                {playing ? (
                  <IconPlayerPauseFilled size={18} />
                ) : (
                  <IconPlayerPlayFilled size={18} />
                )}
              </ActionIcon>
              <ActionIcon
                variant="default"
                radius={10}
                size={40}
                aria-label="Next move"
                disabled={atEnd}
                onClick={() => step(FORWARDS)}
              >
                <IconChevronRight size={20} />
              </ActionIcon>
            </div>

            <SegmentedControl
              size="xs"
              radius={9}
              aria-label="Speed"
              value={speedFactor}
              onChange={setSpeedFactor}
              data={[
                { value: "0.5", label: "½×" },
                { value: "1", label: "1×" },
                { value: "2", label: "2×" },
              ]}
            />
          </div>

          <ol className={classes.moves} aria-label="Moves">
            {moves.map((move, index) => (
              <li key={index}>
                <button
                  type="button"
                  className={`${keys.key} ${classes.move}`}
                  data-done={index < currentMove || undefined}
                  data-active={index === currentMove || undefined}
                  aria-current={index === currentMove ? "step" : undefined}
                  onClick={() => playMove(index)}
                >
                  {move}
                </button>
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
}

export default LessonPlayer;
