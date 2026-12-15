import { motion, type MotionValue } from "motion/react";
import LandingPad from "./LandingPad";
import type { useCubePlayer } from "./useCubePlayer";
import classes from "./CubeOnPad.module.css";

interface CubeOnPadProps extends ReturnType<typeof useCubePlayer> {
  /** The color of each tile, for the ones that are lit */
  colors?: (string | undefined)[];
  /** Raises the cube off the pad */
  lift?: MotionValue<string>;
}

// The cube drops onto the pad as soon as it has loaded
function CubeOnPad({
  containerRef,
  player,
  ready,
  colors = [],
  lift,
}: CubeOnPadProps) {
  return (
    <div className={classes.box}>
      <LandingPad player={player} colors={colors} landed={ready} />
      <motion.div
        className={classes.layer}
        initial="above"
        animate={ready ? "landed" : "above"}
        variants={{
          above: { y: "-30%", opacity: 0, transition: { duration: 0 } },
          landed: {
            y: "0%",
            opacity: 1,
            transition: {
              y: { type: "spring", duration: 0.7, bounce: 0.26 },
              opacity: { duration: 0.18 },
            },
          },
        }}
      >
        <motion.div className={classes.layer} style={{ y: lift }}>
          {/* A plain element, as motion ones ignore a ref that changes */}
          <div ref={containerRef} className={classes.layer} />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default CubeOnPad;
