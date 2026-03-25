import type { TrainingPlan } from "../types/trainingPlan";

export function getInsights(plan: TrainingPlan): string[] {
  const insights: string[] = [];

  const efforts = plan.workouts
    .map((w) => w.feedback?.effort)
    .filter(Boolean) as number[];

  if (efforts.length === 0) return insights;

  const avg = efforts.reduce((a, b) => a + b, 0) / efforts.length;

  if (avg >= 4) {
    insights.push("Você está treinando muito pesado.");
  }

  if (avg <= 2) {
    insights.push("Treinos estão leves — pode evoluir mais.");
  }

  if (avg > 2 && avg < 4) {
    insights.push("Boa progressão de treino.");
  }

  return insights;
}
