import type { CSSProperties } from "react";
import { useCubePlayer, type CubeOptions } from "./useCubePlayer";

// A cube to look at, without any controls
function Cube({ style, ...options }: CubeOptions & { style?: CSSProperties }) {
  const { containerRef } = useCubePlayer(options);
  return <div ref={containerRef} style={style} />;
}

export default Cube;
