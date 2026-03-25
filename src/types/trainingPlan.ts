import type { Workout } from "./workout";

export type TrainingPlan = {
  id: string;
  name: string;

  goal: "5k" | "10k" | "15k" | "half" | "marathon" | "custom";

  startDate: string;
  endDate: string;

  workouts: Workout[];
};
