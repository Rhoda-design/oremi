import {
  addDays,
  daysBetween,
  daysUntilPeriod,
  monthGrid,
  nextPeriodStart,
  toIso,
} from "../src/cycle";
import { checkPassword, passwordOk } from "../src/password";
import { faq } from "../src/data";

describe("cycle maths", () => {
  it("adds days across a month end", () => {
    expect(addDays("2026-11-28", 5)).toBe("2026-12-03");
  });
  it("counts days between dates", () => {
    expect(daysBetween("2026-11-01", "2026-11-15")).toBe(14);
  });
  it("finds the next period start", () => {
    expect(nextPeriodStart("2026-11-01", 28)).toBe("2026-11-29");
  });
  it("counts down, then counts late days as negative", () => {
    expect(daysUntilPeriod("2026-11-20", "2026-11-01", 28)).toBe(9);
    expect(daysUntilPeriod("2026-11-29", "2026-11-01", 28)).toBe(0);
    expect(daysUntilPeriod("2026-12-02", "2026-11-01", 28)).toBe(-3);
  });
  it("formats a date as ISO", () => {
    expect(toIso(new Date(Date.UTC(2026, 0, 5)))).toBe("2026-01-05");
  });
  it("builds a Sunday-first month grid padded with empty cells", () => {
    const grid = monthGrid(2026, 10);
    expect(grid.every((w) => w.length === 7)).toBe(true);
    expect(grid[0].filter((c) => c === null)).toHaveLength(0);
    expect(grid.flat().filter((c) => c !== null)).toHaveLength(30);
    expect(grid[0][0]).toEqual({ day: 1, iso: "2026-11-01" });
  });
});

describe("password rules", () => {
  it("fails a short password on every rule it misses", () => {
    expect(checkPassword("abc")).toEqual([
      { id: "length", ok: false },
      { id: "special", ok: false },
      { id: "numbers", ok: false },
    ]);
  });
  it("accepts a password that meets all three rules", () => {
    expect(passwordOk("Test&123abc")).toBe(true);
  });
  it("needs three numbers", () => {
    expect(passwordOk("Test&12abcd")).toBe(false);
  });
});

describe("faq content", () => {
  it("marks every clinical answer as sample", () => {
    expect(faq.length).toBeGreaterThan(5);
    expect(faq.filter((f) => !f.sample).map((f) => f.id)).toEqual(["fp"]);
  });
});
