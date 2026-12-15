import {
  lazy,
  memo,
  Suspense,
  useMemo,
  type Dispatch,
  type SetStateAction,
} from "react";
import {
  Button,
  Card,
  CloseButton,
  EmptyState,
  Flex,
  Group,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { IconChartLine, IconStopwatch, IconTrash } from "@tabler/icons-react";
import { loadOrRefresh } from "./loadOrRefresh";
import {
  bestTime,
  calculateAverage,
  formatTime,
  type SolveTime,
} from "./solveTimes";
import classes from "./Timer.module.css";

// The graph is the heaviest part of the page, so the timer doesn't wait for it
const SolveChart = lazy(loadOrRefresh(() => import("./SolveChart")));

type SetTimes = Dispatch<SetStateAction<SolveTime[]>>;

interface TimeRowProps {
  number: number;
  solve: SolveTime;
  setTimes: SetTimes;
}

const TimeRow = memo(function TimeRow({
  number,
  solve,
  setTimes,
}: TimeRowProps) {
  const deleteTime = () => {
    setTimes((times) => times.filter((_, i) => times.length - i !== number));
  };

  const togglePenalty = (penalty: "+2" | "DNF") => {
    setTimes((times) =>
      times.map((t, i) =>
        times.length - i === number
          ? {
              ...t,
              penalty: t.penalty === penalty ? "none" : penalty,
              time:
                penalty === "+2" && t.penalty !== "+2"
                  ? t.originalTime + 2000
                  : t.originalTime,
            }
          : t
      )
    );
  };

  return (
    <Flex justify="space-between">
      <Text>
        {number}.{" "}
        {solve.penalty === "DNF" ? (
          <span style={{ color: "red" }}>
            DNF ({formatTime(solve.originalTime)})
          </span>
        ) : solve.penalty === "+2" ? (
          <span style={{ color: "orange" }}>
            {formatTime(solve.time)} ({formatTime(solve.originalTime)})
          </span>
        ) : (
          formatTime(solve.time)
        )}
      </Text>
      <Group gap="xs">
        <Button
          variant="subtle"
          size="xs"
          radius="md"
          onClick={() => togglePenalty("+2")}
        >
          +2
        </Button>
        <Button
          variant="subtle"
          size="xs"
          radius="md"
          onClick={() => togglePenalty("DNF")}
        >
          DNF
        </Button>
        <CloseButton
          radius="md"
          aria-label={`Delete solve ${number}`}
          onClick={deleteTime}
        />
      </Group>
    </Flex>
  );
});

// Best average of any n solves in a row
function bestAverage(times: number[], n: number) {
  if (times.length < n) return null;
  return times.reduce((best, _, i) => {
    const average = calculateAverage(times.slice(i, i + n), n);
    return average === null ? best : Math.min(best, average);
  }, Infinity);
}

interface TimerResultsProps {
  times: SolveTime[];
  setTimes: SetTimes;
  showList: boolean;
  showAverages: boolean;
  showChart: boolean;
}

// Separate from the timer, so holding and starting it doesn't redraw all this
const TimerResults = memo(function TimerResults({
  times,
  setTimes,
  showList,
  showAverages,
  showChart,
}: TimerResultsProps) {
  const isMobile = useMediaQuery("(max-width: 62em)");

  const { pb, ao5, ao12, ao100, ao5pb } = useMemo(() => {
    const counted = times.map((t) => (t.penalty === "DNF" ? Infinity : t.time));
    return {
      pb: bestTime(times),
      ao5: calculateAverage(counted.slice(0, 5), 5),
      ao12: calculateAverage(counted.slice(0, 12), 12),
      ao100: calculateAverage(counted.slice(0, 100), 100),
      ao5pb: bestAverage(counted, 5),
    };
  }, [times]);

  const finished = times.filter(({ penalty }) => penalty !== "DNF").length;

  return (
    <Flex
      className={classes.timeSectionContainer}
      justify="center"
      gap="lg"
      data-quiet
    >
      {showList && (
        <Card
          padding="lg"
          radius="lg"
          withBorder
          className={classes.timerSection}
          style={{ flex: 1, maxWidth: isMobile ? "100%" : `600px` }}
        >
          <Flex justify="space-between" mb="md">
            <Title order={3}>Times</Title>
            {times.length > 0 && (
              <Button
                leftSection={<IconTrash size="1rem" />}
                variant="light"
                radius="md"
                size="sm"
                onClick={() => setTimes([])}
              >
                Clear All
              </Button>
            )}
          </Flex>
          {times.length === 0 && (
            <EmptyState
              className={classes.empty}
              icon={<IconStopwatch />}
              withIndicatorBackground
              title="No times yet"
              description="Scramble your cube, hold the pad, then let go to start your first solve."
            />
          )}
          <Stack>
            {times.slice(0, 1000).map((solve, index) => (
              // Numbered from the first solve, so adding one keeps the rest
              <TimeRow
                key={times.length - index}
                number={times.length - index}
                solve={solve}
                setTimes={setTimes}
              />
            ))}
          </Stack>
        </Card>
      )}

      {showAverages && (
        <Card
          padding="lg"
          radius="lg"
          withBorder
          className={classes.timerSection}
          style={{ flex: 1, maxWidth: isMobile ? "100%" : `600px` }}
        >
          <Title mb="md" order={3}>
            Statistics
          </Title>
          <Table>
            <Table.Tbody>
              <Table.Tr>
                <Table.Td>PB</Table.Td>
                <Table.Td>{formatTime(pb)}</Table.Td>
              </Table.Tr>
              <Table.Tr>
                <Table.Td>AO5</Table.Td>
                <Table.Td>{formatTime(ao5)}</Table.Td>
              </Table.Tr>
              <Table.Tr>
                <Table.Td>AO12</Table.Td>
                <Table.Td>{formatTime(ao12)}</Table.Td>
              </Table.Tr>
              <Table.Tr>
                <Table.Td>AO100</Table.Td>
                <Table.Td>{formatTime(ao100)}</Table.Td>
              </Table.Tr>
              <Table.Tr>
                <Table.Td>AO5 PB</Table.Td>
                <Table.Td>{formatTime(ao5pb)}</Table.Td>
              </Table.Tr>
            </Table.Tbody>
          </Table>
        </Card>
      )}

      {showChart && (
        <Card
          padding="lg"
          radius="lg"
          withBorder
          className={classes.timerSection}
          style={{ flex: 1, maxWidth: isMobile ? "100%" : "600px" }}
        >
          <Title mb="md" order={3}>
            Graph
          </Title>
          {finished < 2 ? (
            <EmptyState
              className={classes.empty}
              icon={<IconChartLine />}
              withIndicatorBackground
              title={finished === 0 ? "Nothing to graph yet" : "One more to go"}
              description="Finish two solves to see how your times change."
            />
          ) : (
            // Keeps its space while the graph loads
            <Suspense fallback={<div style={{ height: 300 }} />}>
              <SolveChart times={times} />
            </Suspense>
          )}
        </Card>
      )}
    </Flex>
  );
});

export default TimerResults;
