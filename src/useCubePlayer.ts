import { useCallback, useEffect, useState } from "react";
import { TwistyPlayer, type TwistyPlayerConfig } from "cubing/twisty";
import { roundCube } from "./roundCube";

export interface CubeOptions {
  /** How many pieces wide the cube is */
  size?: 2 | 3;
  alg?: string;
  setupAlg?: string;
  stickering?: string;
  /** Which pieces keep their colors, in place of a named stickering */
  mask?: string;
  speed?: number;
  hintFacelets?: TwistyPlayerConfig["hintFacelets"];
  dragInput?: TwistyPlayerConfig["experimentalDragInput"];
  /** Shows the cube after its moves instead of before them */
  startAtEnd?: boolean;
}

function updatePlayer(player: TwistyPlayer, config: TwistyPlayerConfig) {
  Object.assign(player, config);
}

// Creates a cube inside the element that gets `containerRef`. Changing the moves
// makes a new cube, while colours and speed update the one already on screen.
export function useCubePlayer({
  size = 3,
  alg = "",
  setupAlg = "",
  stickering = "full",
  mask,
  speed = 0.8,
  hintFacelets = "none",
  dragInput = "auto",
  startAtEnd = false,
}: CubeOptions) {
  const [player, setPlayer] = useState<TwistyPlayer | null>(null);
  const [loaded, setLoaded] = useState<TwistyPlayer | null>(null);

  const containerRef = useCallback(
    (container: HTMLDivElement | null) => {
      if (!container) return;
      const newPlayer = new TwistyPlayer({
        // A 2x2 is a 3x3 that only shows its corners
        puzzle: "3x3x3",
        alg,
        experimentalSetupAlg: setupAlg,
        hintFacelets,
        experimentalDragInput: dragInput,
        backView: "none",
        background: "none",
        controlPanel: "none",
      });
      if (startAtEnd) newPlayer.jumpToEnd();
      container.appendChild(newPlayer);
      setPlayer(newPlayer);
      roundCube(newPlayer, size)
        .catch(() => {
          // Only the look changes, so the cube still works without it
        })
        .finally(() => setLoaded(newPlayer));

      return () => {
        newPlayer.pause();
        newPlayer.remove();
        setPlayer(null);
      };
    },
    [size, alg, setupAlg, hintFacelets, dragInput, startAtEnd]
  );

  useEffect(() => {
    if (player) {
      updatePlayer(player, {
        experimentalStickering: stickering,
        experimentalStickeringMaskOrbits: mask ?? (null as never),
        tempoScale: speed,
      });
    }
  }, [player, stickering, mask, speed]);

  const ready = player !== null && player === loaded;

  return { containerRef, player, ready };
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
  // Kept with its player, so a new cube never shows the last one's move
  const [current, setCurrent] = useState({ player, move: -1 });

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
        setCurrent({
          player,
          move: starts.filter((start) => start < timestamp).length - 1,
        });
      detailedTimelineInfo.addFreshListener(listener);
      stopListening = () => detailedTimelineInfo.removeFreshListener(listener);
    });

    return () => {
      cancelled = true;
      stopListening();
    };
  }, [player]);

  return current.player === player ? current.move : -1;
}
