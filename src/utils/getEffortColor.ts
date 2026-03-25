import type { EffortLevel } from "../types/workoutFeedback";

export function getEffortColor(effort?: EffortLevel) {
  if (!effort) return "#f5f5f5";

  if (effort <= 2) return "#4caf50";
  if (effort === 3) return "#ffb300";

  return "#f44336";
}
