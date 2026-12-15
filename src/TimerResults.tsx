import { memo, useMemo, type Dispatch, type SetStateAction } from "react";
import {
  Button,
  Card,
  CloseButton,
  Flex,
  Group,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { LineChart } from "@mantine/charts";
import { useMediaQuery } from "@mantine/hooks";
import { IconTrash } from "@tabler/icons-react";
import {
  bestTime,
  calculateAverage,
  formatTime,
  type SolveTime,
} from "./solveTimes";
import classes from "./Timer.module.css";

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
  const isMobile = useMediaQuery("(max-width: 768px)");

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

  const chartData = useMemo(
    () =>
      times
        .slice(0, 1000)
        .reverse() // Newest on the right
        .map((solve, index) => ({
          index: index + 1,
          time: solve.penalty === "DNF" ? null : (solve.time / 1000).toFixed(2),
        })),
    [times]
  );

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
            <Button
              leftSection={<IconTrash size="1rem" />}
              variant="light"
              radius="md"
              size="sm"
              onClick={() => setTimes([])}
            >
              Clear All
            </Button>
          </Flex>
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
          <LineChart
            h={300}
            data={chartData}
            dataKey="index"
            series={[{ name: "time", label: "Solve Time", color: "blue" }]}
            curveType="natural"
            tooltipAnimationDuration={200}
            unit="s"
            xAxisProps={{
              tick: false, // Hide the x-axis numbers (ticks)
            }}
            yAxisProps={{
              domain: ["auto", "auto"], // Dynamically adjust y-axis based on data
            }}
          />
        </Card>
      )}
    </Flex>
  );
});

export default TimerResults;
