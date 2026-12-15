import { useEffect } from "react";
import CubeOnPad from "./CubeOnPad";
import { useCubePlayer } from "./useCubePlayer";

// Shows how the cube should look after the scramble. The same cube is turned for
// each new one, because making another would slow down the start of a solve.
export default function ScrambledCube({ scramble }: { scramble: string }) {
  const { containerRef, player, ready } = useCubePlayer({});

  useEffect(() => {
    player?.experimentalModel.setupAlg.set(scramble);
  }, [player, scramble]);

  return (
    <CubeOnPad
      containerRef={containerRef}
      player={player}
      ready={ready && scramble !== ""}
    />
  );
}
