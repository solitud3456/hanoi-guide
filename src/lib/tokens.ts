/**
 * Design tokens, mirrored for TypeScript/JS use.
 *
 * The canonical color VALUES live exactly once, in src/app/globals.css
 * (the @theme block). This module only re-exports references to those
 * CSS variables so that app code (inline styles, Motion values, etc.)
 * can speak in tokens and never hardcode a hex string.
 *
 * In JSX prefer the Tailwind utilities generated from the same tokens
 * (bg-void, text-paper, border-rust, ...). Reach for these JS references
 * only when a utility will not do (e.g. a dynamic inline style).
 */

export const colorTokens = {
  void: "var(--color-void)",
  asphalt: "var(--color-asphalt)",
  asphaltWet: "var(--color-asphalt-wet)",
  moss: "var(--color-moss)",
  goldDirty: "var(--color-gold-dirty)",
  rust: "var(--color-rust)",
  redDeep: "var(--color-red-deep)",
  paper: "var(--color-paper)",
  neonPink: "var(--color-neon-pink)",
  neonBlue: "var(--color-neon-blue)",
} as const;

export type ColorToken = keyof typeof colorTokens;

export const fontTokens = {
  display: "var(--font-display)",
  body: "var(--font-body)",
  mono: "var(--font-mono)",
} as const;

export type FontToken = keyof typeof fontTokens;

/** Build a translucent tint from a palette token without leaving the system. */
export function tokenAlpha(token: ColorToken, percent: number): string {
  return `color-mix(in srgb, ${colorTokens[token]} ${percent}%, transparent)`;
}
