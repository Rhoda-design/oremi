import { en } from './en';

export type Key = keyof typeof en;

export function t(key: Key, vars?: Record<string, string | number>): string {
  let text: string = en[key];
  for (const [name, value] of Object.entries(vars ?? {})) {
    text = text.split(`{${name}}`).join(String(value));
  }
  return text;
}
