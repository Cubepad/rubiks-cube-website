import "@mantine/charts/styles.css";

import { useMemo } from "react";
import { LineChart } from "@mantine/charts";
import { formatTime, type SolveTime } from "./solveTimes";
import classes from "./Timer.module.css";

// With fewer solves than this, they are easy to see without zooming in
const ZOOM_FROM = 10;

export default function SolveChart({ times }: { times: SolveTime[] }) {
  const { data, best, range } = useMemo(() => {
    const data = times
      .slice(0, 1000)
      .reverse() // Newest on the right
      .map((solve, index) => ({
        index: index + 1,
        time: solve.penalty === "DNF" ? null : solve.time / 1000,
      }));
    const finished = data.flatMap(({ index, time }) =>
      time === null ? [] : [{ index, time }]
    );
    const best = finished.reduce((a, b) => (b.time < a.time ? b : a));
    const slowest = Math.max(...finished.map(({ time }) => time));
    // Leaves room for the label under the best solve
    const space = Math.max((slowest - best.time) * 0.2, 0.5);
    return {
      data,
      best,
      range: [
        Math.max(0, Math.floor(best.time - space * 1.5)),
        Math.ceil(slowest + space * 0.5),
      ],
    };
  }, [times]);

  return (
    <LineChart
      h={300}
      data={data}
      dataKey="index"
      series={[{ name: "time", label: "Solve Time", color: "blue" }]}
      curveType="monotone"
      connectNulls
      withDots={data.length <= 60}
      tooltipAnimationDuration={200}
      valueFormatter={(seconds) => formatTime(Math.round(seconds * 1000))}
      tooltipProps={{ labelFormatter: (index) => `Solve ${index}` }}
      referenceDots={[
        {
          x: best.index,
          y: best.time,
          r: 6,
          color: "yellow.6",
          label: `Best ${formatTime(Math.round(best.time * 1000))}`,
          labelPosition: "bottom",
        },
      ]}
      classNames={{ brush: classes.zoom }}
      withBrush={data.length >= ZOOM_FROM}
      brushProps={{ height: 26, travellerWidth: 10 }}
      xAxisProps={{
        tick: false, // Hide the x-axis numbers (ticks)
        padding: { left: 24, right: 24 },
      }}
      yAxisProps={{ domain: range }}
    />
  );
}
