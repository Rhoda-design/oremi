import { evaluateAll, evaluateMethod } from "../src";
import type { FinderRule } from "../src";
import finder from "../../../rules/finder.json";

const rule = (o: Partial<FinderRule>): FinderRule => ({
  id: "T",
  method: "m",
  question: "q",
  when: "yes",
  result: "discuss",
  reason: "r",
  source: "s",
  ...o,
});

describe("rules engine", () => {
  it("returns good when no rule applies", () => {
    expect(evaluateMethod("m", { q: "no" }, [rule({})])).toEqual({
      method: "m",
      verdict: "good",
      reasons: [],
    });
  });
  it("applies a matching rule and keeps the reason", () => {
    const r = evaluateMethod("m", { q: "yes" }, [rule({ result: "notFit" })]);
    expect(r.verdict).toBe("notFit");
    expect(r.reasons).toEqual(["r"]);
  });
  it("routes unsure and missing answers to discuss", () => {
    expect(evaluateMethod("m", { q: "unsure" }, [rule({})]).verdict).toBe(
      "discuss",
    );
    expect(evaluateMethod("m", {}, [rule({})]).verdict).toBe("discuss");
  });
  it("lets the worst verdict win in either order", () => {
    const a = [
      rule({ result: "discuss" }),
      rule({ question: "p", result: "notFit" }),
    ];
    expect(evaluateMethod("m", { q: "yes", p: "yes" }, a).verdict).toBe(
      "notFit",
    );
    expect(
      evaluateMethod("m", { q: "yes", p: "yes" }, [...a].reverse()).verdict,
    ).toBe("notFit");
  });
  it("ignores rules for other methods", () => {
    expect(evaluateMethod("x", { q: "yes" }, [rule({})]).verdict).toBe("good");
  });
  it("groups all methods using the sample rules file", () => {
    const rules = finder.rules as FinderRule[];
    const g = evaluateAll(
      ["pill", "implant"],
      { bloodClots: "yes", highBloodPressure: "no", fibroids: "no" },
      rules,
    );
    expect(g.notFit.map((r) => r.method)).toEqual(["pill"]);
    expect(g.good.map((r) => r.method)).toEqual(["implant"]);
  });
  it("is deterministic", () => {
    const rules = finder.rules as FinderRule[];
    const a = { bloodClots: "unsure" as const };
    expect(evaluateAll(["pill"], a, rules)).toEqual(
      evaluateAll(["pill"], a, rules),
    );
  });
});
