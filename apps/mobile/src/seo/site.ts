// Set EXPO_PUBLIC_SITE_URL at build time to the real domain. Open Graph needs absolute URLs.
export const SITE_URL = (process.env.EXPO_PUBLIC_SITE_URL ?? 'http://localhost:8081').replace(
  /\/$/,
  '',
);

// Only these paths may be indexed. Every other page carries noindex until Dr George signs off the
// clinical content (PRD section 6, FR-6). Add paths here after sign-off.
export const INDEXABLE_PATHS = ['/'];

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

export function isIndexable(path: string): boolean {
  return INDEXABLE_PATHS.includes(path);
}
