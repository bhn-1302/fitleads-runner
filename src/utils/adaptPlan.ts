import type { TrainingPlan } from "../types/trainingPlan";

export function adaptPlan(plan: TrainingPlan): TrainingPlan {
  const workouts = [...plan.workouts];

  const lastWorkout = workouts.filter((w) => w.feedback?.effort).slice(-1)[0];

  if (!lastWorkout || !lastWorkout.feedback) return plan;

  const effort = lastWorkout.feedback.effort;

  const updated = workouts.map((w) => {
    if (w.completed) return w;

    // aumentar carga
    if (effort <= 2 && w.plannedDistance) {
      return {
        ...w,
        plannedDistance: w.plannedDistance + 0.5,
      };
    }

    // reduzir carga
    if (effort >= 4 && w.plannedDistance) {
      return {
        ...w,
        plannedDistance: Math.max(1, w.plannedDistance - 0.5),
      };
    }

    return w;
  });

  return {
    ...plan,
    workouts: updated,
  };
}
