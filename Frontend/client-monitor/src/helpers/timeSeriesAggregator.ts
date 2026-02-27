import { TimeStep } from "@/enums/TimeStep";

export interface TimeSeriesPoint {
  date: string;
  value: number;
}

interface AggregationOptions<T> {
  items: T[];
  getDate: (item: T) => Date | undefined | null;
  step: TimeStep;
  rangeStart: Date;
  rangeEnd: Date;
}

export function aggregateByTimeStep<T>({
  items,
  getDate,
  step,
  rangeStart,
  rangeEnd,
}: AggregationOptions<T>): TimeSeriesPoint[] {
  const normalizedStart = normalizeToStepStart(rangeStart, step);
  const normalizedEnd = normalizeToStepStart(rangeEnd, step);

  const map = new Map<string, number>();

  // 1️⃣ генерируем полный диапазон
  let cursor = new Date(normalizedStart);

  while (cursor <= normalizedEnd) {
    const key = formatKey(cursor, step);
    map.set(key, 0);
    cursor = incrementImmutable(cursor, step);
  }

  // 2️⃣ заполняем данными
  for (const item of items) {
    const date = getDate(item);
    if (!date) continue;

    if (date < normalizedStart || date > rangeEnd) continue;

    const bucketDate = normalizeToStepStart(date, step);
    const key = formatKey(bucketDate, step);

    if (map.has(key)) {
      map.set(key, (map.get(key) ?? 0) + 1);
    }
  }

  return Array.from(map.entries()).map(([date, value]) => ({
    date,
    value,
  }));
}

function normalizeToStepStart(date: Date, step: TimeStep): Date {
  const d = new Date(date);

  switch (step) {
    case TimeStep.Hour:
      d.setMinutes(0, 0, 0);
      break;

    case TimeStep.Day:
      d.setHours(0, 0, 0, 0);
      break;

    case TimeStep.Week: {
      const day = d.getDay() || 7;
      d.setDate(d.getDate() - (day - 1));
      d.setHours(0, 0, 0, 0);
      break;
    }

    case TimeStep.Month:
      d.setDate(1);
      d.setHours(0, 0, 0, 0);
      break;
  }

  return d;
}

function incrementImmutable(date: Date, step: TimeStep): Date {
  const d = new Date(date);

  switch (step) {
    case TimeStep.Hour:
      d.setHours(d.getHours() + 1);
      break;

    case TimeStep.Day:
      d.setDate(d.getDate() + 1);
      break;

    case TimeStep.Week:
      d.setDate(d.getDate() + 7);
      break;

    case TimeStep.Month:
      d.setMonth(d.getMonth() + 1);
      break;
  }

  return d;
}

function formatKey(date: Date, step: TimeStep): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hour = String(date.getHours()).padStart(2, "0");

  switch (step) {
    case TimeStep.Hour:
      return `${year}-${month}-${day} ${hour}:00`;

    case TimeStep.Day:
      return `${year}-${month}-${day}`;

    case TimeStep.Week:
      return `${year}-${month}-${day}`;

    case TimeStep.Month:
      return `${year}-${month}`;
  }
}
