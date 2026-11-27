import { assess } from "../src";
import type { RedFlag } from "../src";
import data from "../../../rules/red-flags.json";

const flags = data.flags as RedFlag[];

describe("escalation", () => {
  it("flags urgent English text", () => {
    expect(assess({ text: "I have CHEST PAIN" }, flags).level).toBe("urgent");
  });
  it("flags urgent Pidgin text", () => {
    expect(assess({ text: "my chest dey pain me" }, flags).level).toBe(
      "urgent",
    );
  });
  it("flags by symptom picker", () => {
    expect(assess({ symptoms: ["severeHeadache"] }, flags)).toEqual({
      level: "urgent",
      matched: ["RF-SAMPLE-2"],
    });
  });
  it("returns soon for soon-level flags and the highest level overall", () => {
    expect(assess({ symptoms: ["heavyBleeding"] }, flags).level).toBe("soon");
    expect(
      assess({ symptoms: ["heavyBleeding", "chestPain"] }, flags).level,
    ).toBe("urgent");
  });
  it("returns none when nothing matches or input is empty", () => {
    expect(assess({ text: "hello" }, flags).level).toBe("none");
    expect(assess({}, flags)).toEqual({ level: "none", matched: [] });
  });
});
