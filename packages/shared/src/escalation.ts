import type { Assessment, Level, RedFlag } from "./types";

const RANK: Record<Level, number> = { none: 0, soon: 1, urgent: 2 };

export function assess(
  input: { text?: string; symptoms?: string[] },
  flags: RedFlag[],
): Assessment {
  const text = (input.text ?? "").toLowerCase();
  const symptoms = input.symptoms ?? [];
  let level: Level = "none";
  const matched: string[] = [];
  for (const flag of flags) {
    const byText = flag.keywords.some((k) => text.includes(k.toLowerCase()));
    const bySymptom = flag.symptoms.some((s) => symptoms.includes(s));
    if (!byText && !bySymptom) continue;
    matched.push(flag.id);
    if (RANK[flag.severity] > RANK[level]) level = flag.severity;
  }
  return { level, matched };
}
