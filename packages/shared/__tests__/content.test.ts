import methods from "../../../content/methods.json";
import guide from "../../../content/ec-guide.json";

describe("placeholder content", () => {
  it("lists the 12 PRD methods plus withdrawal, abstinence and cervical cap (added from the Hertitude designs) and marks every one as sample", () => {
    expect(methods.methods).toHaveLength(15);
    expect(methods.methods.every((m) => m.sample === true)).toBe(true);
  });
  it("has unique method ids", () => {
    const ids = methods.methods.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("has the EC guide steps", () => {
    expect(guide.steps.map((s) => s.id)).toEqual([
      "what",
      "isnt",
      "timing",
      "where",
      "doctor",
    ]);
  });
});
