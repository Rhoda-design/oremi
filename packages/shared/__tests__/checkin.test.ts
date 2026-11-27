import { checkinOutcome } from "../src";

describe("check-in outcome", () => {
  it("passes urgent and soon levels through", () => {
    expect(checkinOutcome("urgent", "mild")).toBe("urgent");
    expect(checkinOutcome("soon", "mild")).toBe("soon");
  });
  it("uses severity for the rest", () => {
    expect(checkinOutcome("none", "severe")).toBe("watch");
    expect(checkinOutcome("none", "mild")).toBe("normal");
    expect(checkinOutcome("none", "x", ["x"])).toBe("watch");
  });
});
