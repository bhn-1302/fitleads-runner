export function getWeekDates(baseDate: string) {
  const date = new Date(baseDate);
  const day = date.getDay(); // 0 (domingo) → 6

  const start = new Date(date);
  start.setDate(date.getDate() - day); // começa no domingo

  const week: string[] = [];

  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);

    week.push(d.toISOString().split("T")[0]);
  }

  return week;
}
