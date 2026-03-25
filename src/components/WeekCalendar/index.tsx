import * as S from "./styles";
import { groupWorkoutsByDate } from "../../utils/groupWorkoutsByDate";
import { getDayName, isToday } from "../../utils/formatDate";
import type { Workout } from "../../types/workout";
import { useEffect, useRef } from "react";

type Props = {
  workouts: Workout[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
};

export function WeekCalendar({ workouts, selectedDate, onSelectDate }: Props) {
  function getWeekDates(baseDate: string) {
    const date = new Date(baseDate);
    const day = date.getDay(); // 0 = domingo

    const start = new Date(date);
    start.setDate(date.getDate() - day); // volta pro domingo

    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d.toISOString().split("T")[0];
    });
  }

  const week = getWeekDates(selectedDate);
  const grouped = groupWorkoutsByDate(workouts);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const active = containerRef.current?.querySelector("[data-active='true']");
    active?.scrollIntoView({ behavior: "smooth", inline: "center" });
  }, [selectedDate]);

  return (
    <S.Container ref={containerRef}>
      {week.map((date) => {
        const workoutsOfDay = grouped[date] || [];
        const workout = workoutsOfDay[0];

        const active = date === selectedDate;
        const today = isToday(date);

        return (
          <S.Day
            key={date}
            data-active={active}
            $active={active}
            $today={today}
            onClick={() => onSelectDate(date)}
          >
            <S.DayName>{getDayName(date)}</S.DayName>
            <S.DayNumber>{date.slice(8, 10)}</S.DayNumber>

            {workout && <S.Dot />}
          </S.Day>
        );
      })}
    </S.Container>
  );
}
