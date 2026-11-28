// Cycle maths for the calendar. Dates are ISO strings (YYYY-MM-DD), always read as UTC.
const DAY = 86_400_000;

export const toIso = (d: Date): string => d.toISOString().slice(0, 10);
const parse = (iso: string): number => Date.parse(`${iso}T00:00:00Z`);

export function addDays(iso: string, days: number): string {
  return toIso(new Date(parse(iso) + days * DAY));
}

export function daysBetween(fromIso: string, toIso_: string): number {
  return Math.round((parse(toIso_) - parse(fromIso)) / DAY);
}

export function nextPeriodStart(
  lastPeriodIso: string,
  cycleLength: number,
): string {
  return addDays(lastPeriodIso, cycleLength);
}

// Positive: days to go. Zero: expected today. Negative: days late.
export function daysUntilPeriod(
  todayIso: string,
  lastPeriodIso: string,
  cycleLength: number,
): number {
  return daysBetween(todayIso, nextPeriodStart(lastPeriodIso, cycleLength));
}

export type MonthCell = { day: number; iso: string } | null;

// Weeks start on Sunday. Empty cells are null.
export function monthGrid(year: number, month: number): MonthCell[][] {
  const first = new Date(Date.UTC(year, month, 1));
  const total = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells: MonthCell[] = Array.from(
    { length: first.getUTCDay() },
    () => null,
  );
  for (let day = 1; day <= total; day += 1) {
    cells.push({ day, iso: toIso(new Date(Date.UTC(year, month, day))) });
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, w) =>
    cells.slice(w * 7, w * 7 + 7),
  );
}
