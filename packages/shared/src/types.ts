export type Answer = "yes" | "no" | "unsure";
export type Answers = Record<string, Answer>;
export type Verdict = "good" | "discuss" | "notFit";

export interface Method {
  id: string;
  name: string;
  tier: 1 | 2 | 3;
  summary: string;
  effectiveness: string;
  howToGet: string;
  sideEffects: string[];
  suits: string;
  myths: { myth: string; fact: string }[];
  timeline: { m1: string; m3: string; m6: string };
  sample: boolean;
}

export interface FinderRule {
  id: string;
  method: string;
  question: string;
  when: Answer;
  result: "discuss" | "notFit";
  reason: string;
  source: string;
}

export interface MethodResult {
  method: string;
  verdict: Verdict;
  reasons: string[];
}

export interface RedFlag {
  id: string;
  severity: "urgent" | "soon";
  keywords: string[];
  symptoms: string[];
  source: string;
}

export type Level = "none" | "soon" | "urgent";

export interface Assessment {
  level: Level;
  matched: string[];
}

export interface HoursWindow {
  start: number;
  end: number;
}

export interface DoctorHours {
  utcOffsetHours: number;
  weekday: HoursWindow;
  weekend: HoursWindow;
  replyWithinHours: number;
}
