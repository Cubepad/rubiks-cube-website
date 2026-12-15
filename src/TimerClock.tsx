import { useLayoutEffect, useRef, type RefObject } from "react";
import { Title } from "@mantine/core";
import { formatTime } from "./solveTimes";
import classes from "./Timer.module.css";

interface TimerClockProps {
  running: boolean;
  startTimeRef: RefObject<number>;
  /** Shown while the timer isn't running */
  time: number;
}

// Writes the time straight to the page, so React has nothing to do on each frame
export default function TimerClock({
  running,
  startTimeRef,
  time,
}: TimerClockProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!running) {
      element.textContent = formatTime(time);
      return;
    }

    let frame = 0;
    let shown = "";
    const update = () => {
      const next = formatTime(performance.now() - startTimeRef.current);
      if (next !== shown) {
        element.textContent = next;
        shown = next;
      }
      frame = requestAnimationFrame(update);
    };
    update();
    return () => cancelAnimationFrame(frame);
  }, [running, startTimeRef, time]);

  return <Title ref={ref} order={1} className={classes.time} />;
}
