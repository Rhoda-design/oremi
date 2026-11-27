import { isDoctorOnline } from "../src";
import type { DoctorHours } from "../src";
import data from "../../../content/doctor-hours.json";

const hours = data as unknown as DoctorHours;
// 2026-11-27 is a Friday. WAT = UTC+1.
describe("doctor hours", () => {
  it("is online on a weekday at 10:00 WAT", () => {
    expect(isDoctorOnline(new Date("2026-11-27T09:00:00Z"), hours)).toBe(true);
  });
  it("is offline on a weekday at 18:00 WAT", () => {
    expect(isDoctorOnline(new Date("2026-11-27T17:00:00Z"), hours)).toBe(false);
  });
  it("uses weekend hours on Saturday: offline at 10:00, online at 13:00 WAT", () => {
    expect(isDoctorOnline(new Date("2026-11-28T09:00:00Z"), hours)).toBe(false);
    expect(isDoctorOnline(new Date("2026-11-28T12:00:00Z"), hours)).toBe(true);
  });
  it("uses weekend hours on Sunday", () => {
    expect(isDoctorOnline(new Date("2026-11-29T12:00:00Z"), hours)).toBe(true);
  });
});
