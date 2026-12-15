import { motion, type MotionValue } from "motion/react";
import classes from "./Glow.module.css";

interface GlowProps {
  color?: string | MotionValue<string>;
  /** Fainter, for pages where people read over it */
  soft?: boolean;
}

// A soft dome of light that falls from the top of the page
function Glow({ color = "#4c86fb", soft }: GlowProps) {
  return (
    <motion.div
      className={classes.glow}
      style={{ "--glow": color } as Record<string, unknown>}
      data-soft={soft || undefined}
      aria-hidden
    />
  );
}

export default Glow;
