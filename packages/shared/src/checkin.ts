import checkinJson from "../../../rules/checkin.json";
import type { Level } from "./types";

export type CheckinOutcome = "normal" | "watch" | "soon" | "urgent";

export function checkinOutcome(
  level: Level,
  severity: string,
  watchSeverities: string[] = checkinJson.watchSeverities,
): CheckinOutcome {
  if (level === "urgent") return "urgent";
  if (level === "soon") return "soon";
  return watchSeverities.includes(severity) ? "watch" : "normal";
}
