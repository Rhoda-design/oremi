import type { DoctorHours } from "./types";

export function isDoctorOnline(now: Date, hours: DoctorHours): boolean {
  const local = new Date(now.getTime() + hours.utcOffsetHours * 3600000);
  const day = local.getUTCDay();
  const window = day === 0 || day === 6 ? hours.weekend : hours.weekday;
  const hour = local.getUTCHours() + local.getUTCMinutes() / 60;
  return hour >= window.start && hour < window.end;
}
