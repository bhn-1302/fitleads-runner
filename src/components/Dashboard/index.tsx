import * as S from "./styles";
import { getDashboardMetrics } from "../../utils/getDashboardMetrics";
import type { TrainingPlan } from "../../types/trainingPlan";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

type Props = {
  plan: TrainingPlan;
};

export function Dashboard({ plan }: Props) {
  const metrics = getDashboardMetrics(plan);

  const chartData = Object.entries(metrics.typeCount).map(([type, value]) => ({
    name: type,
    value,
  }));

  const COLORS = ["#FF6B00", "#FF8C42", "#F59E0B", "#EF4444", "#9E9E9E"];

  return (
    <S.Container>
      <S.Title>Resumo do Plano</S.Title>

      <S.Grid>
        <S.Card>
          <S.Value>{metrics.totalDistance} km</S.Value>
          <S.Label>Volume</S.Label>
        </S.Card>

        <S.Card>
          <S.Value>{metrics.totalWorkouts}</S.Value>
          <S.Label>Treinos</S.Label>
        </S.Card>

        <S.Card>
          <S.Value>{metrics.avgEffort}</S.Value>
          <S.Label>Esforço</S.Label>
        </S.Card>
      </S.Grid>

      <S.ChartContainer>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              outerRadius={80}
              innerRadius={50} 
              paddingAngle={3}
            >
              {chartData.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </S.ChartContainer>

      <S.Types>
        {Object.entries(metrics.typeCount).map(([type, count]) => (
          <S.TypeItem key={type}>
            {type}: {count}
          </S.TypeItem>
        ))}
      </S.Types>
    </S.Container>
  );
}
