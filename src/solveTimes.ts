export interface SolveTime {
  time: number;
  penalty: "none" | "+2" | "DNF";
  originalTime: number;
}

export function formatTime(time: number | null) {
  if (time === null) return "None";
  if (!Number.isFinite(time)) return "DNF";
  const minutes = Math.floor(time / 60000);
  const seconds = Math.floor((time % 60000) / 1000);
  const hundredths = Math.floor((time % 1000) / 10)
    .toString()
    .padStart(2, "0");
  return minutes > 0
    ? `${minutes}:${seconds.toString().padStart(2, "0")}.${hundredths}`
    : `${seconds}.${hundredths}`;
}

export function calculateAverage(times: number[], n: number) {
  if (times.length < n) return null;
  const sortedTimes = [...times].sort((a, b) => a - b).slice(1, -1);
  return sortedTimes.reduce((a, b) => a + b, 0) / (n - 2);
}

export function bestTime(times: SolveTime[]) {
  return times.length > 0
    ? Math.min(...times.filter((t) => t.penalty !== "DNF").map((t) => t.time))
    : null;
}
