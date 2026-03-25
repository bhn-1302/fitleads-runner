import type { WorkoutType } from "../types/workout";

export function getWorkoutLabel(type: WorkoutType) {
  switch (type) {
    case "easy":
      return "Leve";
    case "interval":
      return "Tiro";
    case "long":
      return "Longo";
    case "tempo":
      return "Tempo";
    case "rest":
      return "Descanso";
    default:
      return "";
  }
}

export function getWorkoutColor(type: WorkoutType) {
  switch (type) {
    case "easy":
      return "#4caf50";
    case "interval":
      return "#f44336";
    case "long":
      return "#ff9800";
    case "tempo":
      return "#2196f3";
    case "rest":
      return "#9e9e9e";
    default:
      return "#ccc";
  }
}
