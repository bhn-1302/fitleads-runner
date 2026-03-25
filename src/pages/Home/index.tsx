import * as S from "./styles";
import { useState, useMemo } from "react";
import type { TrainingPlan } from "../../types/trainingPlan";
import type { EffortLevel } from "../../types/workoutFeedback";
import { getEffortColor } from "../../utils/getEffortColor";
import { adaptPlan } from "../../utils/adaptPlan";
import { exportPlanToPDF } from "../../utils/exportPlanPDF";
import { getInsights } from "../../utils/getInsights";
import { WeekCalendar } from "../../components/WeekCalendar";
import { Dashboard } from "../../components/Dashboard";
import type { Workout } from "../../types/workout";
import { getToday } from "../../utils/getToday";
import { theme } from "../../styles/theme";

export default function Home() {
  const [plan, setPlan] = useState<TrainingPlan>({
    id: "local",
    name: "Meu Plano",
    goal: "custom",
    startDate: getToday(),
    endDate: getToday(),
    workouts: [],
  });

  const [selectedDate, setSelectedDate] = useState(plan.startDate);

  const insights = useMemo(() => getInsights(plan), [plan]);

  const [editingId, setEditingId] = useState<string | null>(null);

  const [isCreating, setIsCreating] = useState(false);

  const [newWorkout, setNewWorkout] = useState({
    type: "easy" as Workout["type"],
    plannedDistance: "",
    plannedDuration: "",
    notes: "",
  });

  function updatePlan(updatedWorkouts: TrainingPlan["workouts"]) {
    const newPlan = { ...plan, workouts: updatedWorkouts };
    setPlan(adaptPlan(newPlan));
  }

  function toggleComplete(workoutId: string) {
    const updated = plan.workouts.map((w) => {
      if (w.id === workoutId) {
        return {
          ...w,
          completed: !w.completed,
        };
      }
      return w;
    });

    updatePlan(updated);
  }

  function setEffort(workoutId: string, effort: EffortLevel) {
    const updated = plan.workouts.map((w) => {
      if (w.id === workoutId) {
        return {
          ...w,
          feedback: {
            ...(w.feedback ?? {}),
            effort,
            completed: true,
          },
        };
      }
      return w;
    });

    updatePlan(updated);
  }

  function createEmptyPlan(): TrainingPlan {
    const today = getToday();

    return {
      id: crypto.randomUUID(),
      name: "Novo Plano",
      goal: "custom",
      startDate: today,
      endDate: today,
      workouts: [],
    };
  }

  function resetPlan() {
    const newPlan = createEmptyPlan();
    setPlan(newPlan);
    setSelectedDate(newPlan.startDate);
  }

  function handleCreateWorkout() {
    const newW: Workout = {
      id: crypto.randomUUID(),
      date: selectedDate,
      type: newWorkout.type,
      completed: false,

      plannedDistance: newWorkout.plannedDistance
        ? Number(newWorkout.plannedDistance)
        : undefined,

      plannedDuration: newWorkout.plannedDuration
        ? Number(newWorkout.plannedDuration)
        : undefined,

      notes: newWorkout.notes || undefined,
    };

    updatePlan([...plan.workouts, newW]);

    // reset
    setNewWorkout({
      type: "easy",
      plannedDistance: "",
      plannedDuration: "",
      notes: "",
    });

    setIsCreating(false);
  }

  function updateWorkout(workoutId: string, updates: Partial<Workout>) {
    const updated = plan.workouts.map((w) => {
      if (w.id === workoutId) {
        return { ...w, ...updates };
      }
      return w;
    });

    updatePlan(updated);
  }

  const workoutsOfDay = plan.workouts.filter((w) => w.date === selectedDate);

  return (
    <S.Container>
      <S.Title>{plan.name}</S.Title>

      <Dashboard plan={plan} />

      <WeekCalendar
        workouts={plan.workouts}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
      />

      <S.SectionTitle>Treinos do dia</S.SectionTitle>

      <S.Button onClick={() => setIsCreating(true)}>
        + Adicionar treino
      </S.Button>

      {isCreating && (
        <S.Card $bg={theme.colors.surface}>
          <S.SectionTitle>Novo treino</S.SectionTitle>

          <label>Tipo</label>
          <select
            value={newWorkout.type}
            onChange={(e) =>
              setNewWorkout({
                ...newWorkout,
                type: e.target.value as Workout["type"],
              })
            }
          >
            <option value="easy">Leve</option>
            <option value="moderate">Moderado</option>
            <option value="interval">Tiro</option>
            <option value="long">Longo</option>
            <option value="tempo">Ritmo</option>
            <option value="rest">Descanso</option>
          </select>

          <label>Distância (km)</label>
          <S.Input
            type="number"
            value={newWorkout.plannedDistance}
            onChange={(e) =>
              setNewWorkout({ ...newWorkout, plannedDistance: e.target.value })
            }
          />

          <label>Duração (min)</label>
          <S.Input
            type="number"
            value={newWorkout.plannedDuration}
            onChange={(e) =>
              setNewWorkout({ ...newWorkout, plannedDuration: e.target.value })
            }
          />

          <label>Observações</label>
          <S.Input
            value={newWorkout.notes}
            onChange={(e) =>
              setNewWorkout({ ...newWorkout, notes: e.target.value })
            }
          />

          <S.Button onClick={handleCreateWorkout}>Salvar treino</S.Button>

          <S.ExportButton onClick={() => setIsCreating(false)}>
            Cancelar
          </S.ExportButton>
        </S.Card>
      )}

      {workoutsOfDay.length === 0 && (
        <S.EmptyState>Dia de descanso 🧘‍♂️</S.EmptyState>
      )}

      {workoutsOfDay.map((workout) => (
        <S.Card key={workout.id} $bg={getEffortColor(workout.feedback?.effort)}>
          <S.Type onClick={() => setEditingId(workout.id)}>
            {workout.type === "easy" && "Leve"}
            {workout.type === "moderate" && "Moderado"}
            {workout.type === "interval" && "Tiro"}
            {workout.type === "long" && "Longo"}
            {workout.type === "tempo" && "Ritmo"}
            {workout.type === "rest" && "Descanso"}
          </S.Type>

          {editingId === workout.id && (
            <>
              <select
                value={workout.type}
                onChange={(e) =>
                  updateWorkout(workout.id, {
                    type: e.target.value as Workout["type"],
                  })
                }
              >
                <option value="easy">Leve</option>
                <option value="interval">Tiro</option>
                <option value="long">Longo</option>
                <option value="tempo">Ritmo</option>
                <option value="rest">Descanso</option>
              </select>

              <input
                type="number"
                placeholder="Distância (km)"
                value={workout.plannedDistance || ""}
                onChange={(e) =>
                  updateWorkout(workout.id, {
                    plannedDistance: Number(e.target.value),
                  })
                }
              />

              <input
                type="number"
                placeholder="Duração (min)"
                value={workout.plannedDuration || ""}
                onChange={(e) =>
                  updateWorkout(workout.id, {
                    plannedDuration: Number(e.target.value),
                  })
                }
              />

              <S.Button onClick={() => setEditingId(null)}>Salvar</S.Button>
            </>
          )}

          <S.Date>{workout.date}</S.Date>

          {workout.plannedDistance && <p>{workout.plannedDistance} km</p>}
          {workout.plannedDuration && <p>{workout.plannedDuration} min</p>}

          <S.Button onClick={() => toggleComplete(workout.id)}>
            {workout.completed ? "Concluído ✅" : "Marcar como feito"}
          </S.Button>

          <S.EffortContainer>
            {([1, 2, 3, 4, 5] as const).map((level) => (
              <S.EffortButton
                key={level}
                $active={workout.feedback?.effort === level}
                onClick={() => setEffort(workout.id, level)}
              >
                {level}
              </S.EffortButton>
            ))}
          </S.EffortContainer>
        </S.Card>
      ))}

      <S.InsightsContainer>
        {insights.map((text, index) => (
          <S.Insight key={index}>{text}</S.Insight>
        ))}
      </S.InsightsContainer>

      <S.ExportButton onClick={resetPlan}>Novo Plano</S.ExportButton>

      <S.ExportButton onClick={() => exportPlanToPDF(plan)}>
        Exportar PDF
      </S.ExportButton>
    </S.Container>
  );
}
