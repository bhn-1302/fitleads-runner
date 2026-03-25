import type { TrainingPlan } from "../types/trainingPlan";

export const defaultPlan: TrainingPlan = {
  id: "1",
  name: "Plano 5K - Iniciante",
  goal: "5k",
  startDate: "2026-03-24",
  endDate: "2026-04-30",

  workouts: [
    {
      id: "w1",
      date: "2026-03-24",
      type: "easy",
      plannedDistance: 3,
      completed: false,
    },
    {
      id: "w2",
      date: "2026-03-25",
      type: "rest",
      completed: false,
    },
    {
      id: "w3",
      date: "2026-03-26",
      type: "interval",
      plannedDuration: 20,
      notes: "5x tiros de 1 min",
      completed: false,
    },
  ],
};
