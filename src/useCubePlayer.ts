import { useCallback, useEffect, useState } from "react";
import { TwistyPlayer, type TwistyPlayerConfig } from "cubing/twisty";

export interface CubeOptions {
  alg?: string;
  setupAlg?: string;
  stickering?: string;
  speed?: number;
  hintFacelets?: TwistyPlayerConfig["hintFacelets"];
  dragInput?: TwistyPlayerConfig["experimentalDragInput"];
}

function updatePlayer(player: TwistyPlayer, config: TwistyPlayerConfig) {
  Object.assign(player, config);
}

// Creates a cube inside the element that gets `containerRef`. Changing the moves
// makes a new cube, while colours and speed update the one already on screen.
export function useCubePlayer({
  alg = "",
  setupAlg = "",
  stickering = "full",
  speed = 0.8,
  hintFacelets = "none",
  dragInput = "auto",
}: CubeOptions) {
  const [player, setPlayer] = useState<TwistyPlayer | null>(null);

  const containerRef = useCallback(
    (container: HTMLDivElement | null) => {
      if (!container) return;
      const newPlayer = new TwistyPlayer({
        puzzle: "3x3x3",
        alg,
        experimentalSetupAlg: setupAlg,
        hintFacelets,
        experimentalDragInput: dragInput,
        backView: "none",
        background: "none",
        controlPanel: "none",
      });
      container.appendChild(newPlayer);
      setPlayer(newPlayer);

      return () => {
        newPlayer.pause();
        newPlayer.remove();
        setPlayer(null);
      };
    },
    [alg, setupAlg, hintFacelets, dragInput]
  );

  useEffect(() => {
    if (player) {
      updatePlayer(player, {
        experimentalStickering: stickering,
        tempoScale: speed,
      });
    }
  }, [player, stickering, speed]);

  return { containerRef, player };
}

// Follows the cube itself, so it also notices when an animation ends on its own.
export function usePlayback(player: TwistyPlayer | null) {
  const [playback, setPlayback] = useState({
    playing: false,
    atStart: true,
    atEnd: false,
  });

  useEffect(() => {
    if (!player) return;
    const { coarseTimelineInfo } = player.experimentalModel;
    coarseTimelineInfo.addFreshListener(setPlayback);
    return () => coarseTimelineInfo.removeFreshListener(setPlayback);
  }, [player]);

  return playback;
}

// Index of the move being made, or of the last one made when the cube is still.
// -1 before the first move.
export function useCurrentMove(player: TwistyPlayer | null) {
  const [currentMove, setCurrentMove] = useState(-1);

  useEffect(() => {
    if (!player) return;
    const { detailedTimelineInfo, indexer } = player.experimentalModel;
    let cancelled = false;
    let stopListening = () => {};

    indexer.get().then((moves) => {
      if (cancelled) return;
      const starts = Array.from({ length: moves.numAnimatedLeaves() }, (_, i) =>
        Number(moves.indexToMoveStartTimestamp(i as never))
      );
      const listener = ({ timestamp }: { timestamp: number }) =>
        setCurrentMove(starts.filter((start) => start < timestamp).length - 1);
      detailedTimelineInfo.addFreshListener(listener);
      stopListening = () => detailedTimelineInfo.removeFreshListener(listener);
    });

    return () => {
      cancelled = true;
      stopListening();
    };
  }, [player]);

  return currentMove;
}
