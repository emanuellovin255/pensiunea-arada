import type { CSSProperties } from "react";

/**
 * The blur placeholder as a plain background on the wrapper, instead of
 * next/image's `placeholder="blur"`.
 *
 * Next's version inlines an SVG filter into the style attribute — a couple of
 * kilobytes of `color-interpolation-filters` per image, plus the
 * `color: transparent` that `@/components/ui/Photo` exists to strip. Inline
 * colours are what accessibility audits flag, because a contrast ratio cannot
 * be read out of a style attribute. This is one short data URL, no colour, and
 * the same blur-up on screen.
 */
export function blurBackdrop(blurDataURL: string): CSSProperties {
  return { backgroundImage: `url(${blurDataURL})` };
}
