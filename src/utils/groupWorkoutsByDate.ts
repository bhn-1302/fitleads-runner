import type { Workout } from "../types/workout";

export function groupWorkoutsByDate(workouts: Workout[]) {
  const map: Record<string, Workout[]> = {};

  workouts.forEach((w) => {
    if (!map[w.date]) {
      map[w.date] = [];
    }
    map[w.date].push(w);
  });

  return map;
}
