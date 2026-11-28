import methodsJson from "../../../content/methods.json";
import faqJson from "../../../content/faq.json";
import ecGuideJson from "../../../content/ec-guide.json";
import doctorHoursJson from "../../../content/doctor-hours.json";
import finderJson from "../../../rules/finder.json";
import redFlagsJson from "../../../rules/red-flags.json";
import countryNg from "../../../rules/country/NG.json";
import type { DoctorHours, FinderRule, Method, RedFlag } from "./types";

export const methods = methodsJson.methods as Method[];
export const ecGuide = ecGuideJson.steps as {
  id: string;
  title: string;
  body: string;
}[];
export const faq = faqJson.items as {
  id: string;
  q: string;
  a: string;
  sample: boolean;
}[];
export const doctorHours = doctorHoursJson as unknown as DoctorHours;
export const finderRules = finderJson.rules as FinderRule[];
export const redFlags = redFlagsJson.flags as RedFlag[];
export const country = countryNg;

export function getMethod(id: string): Method | undefined {
  return methods.find((m) => m.id === id);
}
