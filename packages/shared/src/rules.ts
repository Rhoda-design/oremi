import type { Answers, FinderRule, MethodResult, Verdict } from "./types";

const RANK: Record<Verdict, number> = { good: 0, discuss: 1, notFit: 2 };

function verdictFor(rule: FinderRule, answers: Answers): Verdict | null {
  const answer = answers[rule.question];
  if (answer === rule.when) return rule.result;
  if (answer === undefined || answer === "unsure") return "discuss";
  return null;
}

export function evaluateMethod(
  method: string,
  answers: Answers,
  rules: FinderRule[],
): MethodResult {
  let verdict: Verdict = "good";
  const reasons: string[] = [];
  for (const rule of rules.filter((r) => r.method === method)) {
    const hit = verdictFor(rule, answers);
    if (hit === null) continue;
    reasons.push(rule.reason);
    if (RANK[hit] > RANK[verdict]) verdict = hit;
  }
  return { method, verdict, reasons };
}

export function evaluateAll(
  methods: string[],
  answers: Answers,
  rules: FinderRule[],
) {
  const results = methods.map((m) => evaluateMethod(m, answers, rules));
  return {
    good: results.filter((r) => r.verdict === "good"),
    discuss: results.filter((r) => r.verdict === "discuss"),
    notFit: results.filter((r) => r.verdict === "notFit"),
  };
}
