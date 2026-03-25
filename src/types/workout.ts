import type { WorkoutFeedback } from "./workoutFeedback";

export type WorkoutType =
  | "easy"
  | "moderate"
  | "interval"
  | "long"
  | "tempo"
  | "rest";

export type Workout = {
    id: string;
    date: string; 

    type: WorkoutType;

    plannedDistance?: number;
    plannedDuration?: number;

    notes?: string;

    //preenchido após a execução
    completed?: boolean;
    actualDistance?: number;
    actualDuration?: number;

    feedback?: WorkoutFeedback;
}