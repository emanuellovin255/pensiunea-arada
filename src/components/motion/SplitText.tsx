"use client";

import { useRef, type CSSProperties } from "react";
import { useInViewSafe } from "@/components/motion/use-in-view-safe";
import { cn } from "@/lib/utils";

/**
 * Reveals a heading line by line from behind a mask. Each line is its own
 * overflow-hidden row, so the words slide up out of nothing rather than fading
 * in place.
 *
 * The mask is the whole risk here: a line parked below its row is a line that
 * is not on the page at all. So the offset is applied only under `.js`, and the
 * slide is a CSS transition — the heading is legible whether or not anything
 * ever animates it. See `.split-line` in globals.css.
 */
export function SplitText({
  lines,
  className,
  lineClassName,
  delay = 0,
  as: Tag = "h1",
}: {
  lines: readonly string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "p" | "div";
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const shown = useInViewSafe(ref);

  return (
    <Tag ref={ref} data-shown={shown} className={className} aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span
          key={i}
          className={cn("split-line block overflow-hidden pb-[0.08em]", lineClassName)}
          style={
            { "--reveal-delay": `${delay + i * 0.07}s` } as CSSProperties
          }
          aria-hidden
        >
          <span className="block will-change-transform">{line}</span>
        </span>
      ))}
    </Tag>
  );
}
