import { getToday } from "./getToday";

export function getDayName(dateString: string) {
  const date = new Date(dateString);

  return date.toLocaleDateString("pt-BR", {
    weekday: "short",
  });
}

export function isToday(date: string) {
  return date === getToday();
}
