import {
  lazy,
  Suspense,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import {
  Container,
  Popover,
  Text,
  Anchor,
  Group,
  ActionIcon,
  Tooltip,
} from "@mantine/core";
import {
  IconRefresh,
  IconChartLine,
  IconList,
  IconDeviceDesktopAnalytics,
  IconHelp,
} from "@tabler/icons-react";
import { Link } from "react-router";
import { randomScrambleForEvent } from "cubing/scramble";
import { useMediaQuery } from "@mantine/hooks";
import { loadOrRefresh } from "./loadOrRefresh";
import TimerClock from "./TimerClock";
import TimerResults from "./TimerResults";
import { bestTime, type SolveTime } from "./solveTimes";
import classes from "./Timer.module.css";

// The timer doesn't wait for the cube to load
const ScrambledCube = lazy(loadOrRefresh(() => import("./ScrambledCube")));

// How long the pad is held before letting go starts the timer
const HOLD_TIME = 300;

type Hold = "none" | "holding" | "ready";

export default function Timer() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [scramble, setScramble] = useState("");
  const [scrambleFailed, setScrambleFailed] = useState(false);
  const scrambleRequestRef = useRef(0);
  const [times, setTimes] = useState<SolveTime[]>(() => {
    const savedTimes = localStorage.getItem("cubeTimes");
    return savedTimes ? JSON.parse(savedTimes) : [];
  });
  const [showChart, setShowChart] = useState(true);
  const [showList, setShowList] = useState(true);
  const [showAverages, setShowAverages] = useState(true);
  const [hold, setHold] = useState<Hold>("none");
  // The same value, readable straight away inside the event handlers
  const holdRef = useRef<Hold>("none");
  const holdTimerRef = useRef<number | undefined>(undefined);
  const startTimeRef = useRef<number>(0);

  const isMobile = useMediaQuery("(max-width: 768px)");

  const newScramble = useCallback(async () => {
    // Scrambles are generated in the background, so ignore any but the latest
    const request = ++scrambleRequestRef.current;
    let next = "";
    try {
      next = (await randomScrambleForEvent("333")).toString();
    } catch (error) {
      console.error(error);
    }
    if (request === scrambleRequestRef.current) {
      setScramble(next);
      setScrambleFailed(next === "");
    }
  }, []);

  useEffect(() => {
    newScramble();
  }, [newScramble]);

  useEffect(() => {
    localStorage.setItem("cubeTimes", JSON.stringify(times));
  }, [times]);

  const startStop = useCallback(() => {
    if (!isRunning) {
      startTimeRef.current = performance.now();
      setTime(0);
      newScramble();
      setIsRunning(true);
    } else {
      const finalTime = Math.floor(performance.now() - startTimeRef.current);
      setTime(finalTime);
      setTimes((prevTimes) => [
        { time: finalTime, penalty: "none", originalTime: finalTime },
        ...prevTimes,
      ]);
      setIsRunning(false);
    }
  }, [isRunning, newScramble]);

  const reset = useCallback(() => {
    if (isRunning) {
      setIsRunning(false);
    }
    setTime(0);
    newScramble();
  }, [isRunning, newScramble]);

  const changeHold = useCallback((next: Hold) => {
    window.clearTimeout(holdTimerRef.current);
    holdRef.current = next;
    setHold(next);
  }, []);

  // Pressing stops a running timer, or starts getting ready for a new solve
  const press = useCallback(() => {
    if (isRunning) {
      startStop();
      return;
    }
    if (holdRef.current !== "none") return;
    changeHold("holding");
    holdTimerRef.current = window.setTimeout(
      () => changeHold("ready"),
      HOLD_TIME
    );
  }, [isRunning, startStop, changeHold]);

  const release = useCallback(() => {
    const ready = holdRef.current === "ready";
    changeHold("none");
    if (ready) startStop();
  }, [startStop, changeHold]);

  useEffect(() => () => window.clearTimeout(holdTimerRef.current), []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isSpace = event.code === "Space";
      // Space would scroll the page, or press whichever button was used last
      if (isSpace) event.preventDefault();
      if (event.repeat) return;

      if (event.code === "Escape") {
        event.preventDefault();
        changeHold("none");
        reset();
      } else if (isSpace || (isRunning && !event.code.startsWith("F"))) {
        event.preventDefault();
        press();
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        event.preventDefault();
        release();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [press, release, reset, changeHold, isRunning]);

  const latest = times[0];
  const pb = useMemo(() => bestTime(times), [times]);
  const isBest =
    !isRunning &&
    times.length > 1 &&
    latest.penalty !== "DNF" &&
    latest.time === pb &&
    latest.time === time;

  const padState = isRunning ? "running" : isBest ? "best" : hold;
  const padMessage = isRunning
    ? "Press anywhere on the pad to stop"
    : hold === "ready"
      ? "Let go to start"
      : hold === "holding"
        ? "Keep holding"
        : isBest
          ? "New personal best"
          : isMobile
            ? "Hold the pad to get ready"
            : "Hold the pad or the space bar to get ready";

  return (
    <Container
      size="xl"
      className={classes.timer}
      data-running={isRunning || undefined}
    >
      <div className={classes.scramble} data-quiet>
        <div className={classes.scrambleInfo}>
          <Text className={classes.scrambleText}>
            {scrambleFailed
              ? "Couldn't generate a scramble. Try refreshing it."
              : scramble || "Generating scramble..."}
          </Text>

          <Group gap="sm" className={classes.tools}>
            <Tooltip radius="md" label="Refresh Scramble">
              <ActionIcon variant="transparent" onClick={newScramble}>
                <IconRefresh />
              </ActionIcon>
            </Tooltip>
            <Tooltip radius="md" label="Times List">
              <ActionIcon
                variant="transparent"
                onClick={() => setShowList(!showList)}
              >
                <IconList />
              </ActionIcon>
            </Tooltip>
            <Tooltip radius="md" label="Statistics">
              <ActionIcon
                variant="transparent"
                onClick={() => setShowAverages(!showAverages)}
              >
                <IconDeviceDesktopAnalytics />
              </ActionIcon>
            </Tooltip>
            <Tooltip radius="md" label="Graph">
              <ActionIcon
                variant="transparent"
                onClick={() => setShowChart(!showChart)}
              >
                <IconChartLine />
              </ActionIcon>
            </Tooltip>
            <Popover
              width={220}
              radius="md"
              position="bottom"
              withArrow
              shadow="md"
            >
              <Popover.Target>
                <ActionIcon
                  variant="transparent"
                  aria-label="About the scramble"
                >
                  <IconHelp />
                </ActionIcon>
              </Popover.Target>
              <Popover.Dropdown>
                <Text size="sm">
                  This is the scramble to mix up the cube before a solve. Refer
                  to the{" "}
                  <Anchor component={Link} to="/cube-basics">
                    Cube Basics
                  </Anchor>{" "}
                  section to learn how to read the notation. Start with a solved
                  cube, green facing you and white on top. Yours should end up
                  looking like the one shown here.
                </Text>
              </Popover.Dropdown>
            </Popover>
          </Group>
        </div>
        <div className={classes.scrambledCube}>
          <Suspense fallback={null}>
            <ScrambledCube scramble={scramble} />
          </Suspense>
        </div>
      </div>

      <div
        className={classes.pad}
        data-state={hold === "none" ? padState : hold}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          press();
        }}
        onPointerUp={release}
        onPointerCancel={() => changeHold("none")}
        onContextMenu={(event) => event.preventDefault()}
      >
        <TimerClock
          running={isRunning}
          startTimeRef={startTimeRef}
          time={time}
        />
        <Text className={classes.message} aria-live="polite">
          {padMessage}
        </Text>
      </div>

      <TimerResults
        times={times}
        setTimes={setTimes}
        showList={showList}
        showAverages={showAverages}
        showChart={showChart}
      />
    </Container>
  );
}
