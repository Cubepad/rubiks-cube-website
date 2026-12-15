import { useEffect, type RefObject } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { TwistyPlayer } from "cubing/twisty";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

// Ties the cube's animation to the page scroll. Each stage section plays its own
// part of the solve, finishing as its text settles into place.
export function useScrollSolve(
  player: TwistyPlayer | null,
  stagesRef: RefObject<HTMLElement | null>,
  stageAlgs: string[]
) {
  const reducedMotion = useReducedMotion();
  const target = useMotionValue(0);
  // Counts stages: 1.5 is halfway through the second one
  const progress = useSpring(target, { stiffness: 120, damping: 26 });

  useEffect(() => {
    const update = () => {
      const stages = Array.from(stagesRef.current?.children ?? []);
      // The cube covers the top of the screen on narrow layouts
      const narrow = window.matchMedia("(max-width: 62em)").matches;
      const settled = window.innerHeight * (narrow ? 0.74 : 0.55);
      const total = stages.reduce((sum, stage) => {
        const { top, height } = stage.getBoundingClientRect();
        const distance = top + height / 2 - settled;
        return sum + clamp(1 - distance / (height * 0.9));
      }, 0);
      // On tall screens the first stage is in view before any scrolling
      const scrolled = window.scrollY / (window.innerHeight * 0.35);
      const solved = Math.min(total, scrolled);

      if (reducedMotion) {
        progress.jump(Math.floor(solved + 0.5));
      } else {
        target.set(solved);
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [stagesRef, target, progress, reducedMotion]);

  useEffect(() => {
    if (!player) return;
    let stopListening = () => {};
    let cancelled = false;

    player.experimentalModel.indexer.get().then((indexer) => {
      if (cancelled) return;
      let moves = 0;
      const boundaries = [0];
      for (const alg of stageAlgs) {
        moves += alg.split(" ").length;
        boundaries.push(
          Number(indexer.indexToMoveStartTimestamp(moves as never))
        );
      }
      // The last index is the start of the final move, not the end of it
      boundaries[stageAlgs.length] = Number(indexer.algDuration());

      const show = (value: number) => {
        const stage = Math.min(Math.floor(value), stageAlgs.length - 1);
        const [start, end] = [boundaries[stage], boundaries[stage + 1]];
        const timestamp = start + (end - start) * clamp(value - stage);
        player.experimentalModel.timestampRequest.set(timestamp as never);
      };
      show(progress.get());
      stopListening = progress.on("change", show);
    });

    return () => {
      cancelled = true;
      stopListening();
    };
  }, [player, progress, stageAlgs]);

  return progress;
}
