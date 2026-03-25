import type { TrainingPlan } from "../types/trainingPlan";

export function getDashboardMetrics(plan: TrainingPlan) {
  const workouts = plan.workouts;

  let totalDistance = 0;
  const totalWorkouts = workouts.length;

  let effortSum = 0;
  let effortCount = 0;

  const typeCount: Record<string, number> = {};

  workouts.forEach((w) => {
    // volume
    if (w.plannedDistance) {
      totalDistance += w.plannedDistance;
    }

    // esforço
    if (w.feedback?.effort) {
      effortSum += w.feedback.effort;
      effortCount++;
    }

    // tipo
    typeCount[w.type] = (typeCount[w.type] || 0) + 1;
  });

  const avgEffort = effortCount > 0 ? effortSum / effortCount : 0;

  return {
    totalDistance,
    totalWorkouts,
    avgEffort: Number(avgEffort.toFixed(1)),
    typeCount,
  };
}
