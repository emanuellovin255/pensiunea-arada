"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useInViewSafe } from "@/components/motion/use-in-view-safe";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "none";

const directions: Record<Direction, string> = {
  up: "reveal-up",
  down: "reveal-down",
  left: "reveal-left",
  right: "reveal-right",
  none: "",
};

/**
 * Fades its child in as it comes into view. Both halves of that — the hidden
 * state and the move out of it — live in CSS, so a photograph inside one is
 * never at the mercy of a script that failed to load or an observer that never
 * fired. See `.reveal` in globals.css.
 */
export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: {
  children: ReactNode;
  delay?: number;
  direction?: Direction;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInViewSafe(ref);

  return (
    <div
      ref={ref}
      data-shown={shown}
      style={
        delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined
      }
      className={cn("reveal", directions[direction], className)}
    >
      {children}
    </div>
  );
}

/** Staggers its direct children as they scroll into view. */
export function RevealGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInViewSafe(ref, 60);

  return (
    <div ref={ref} data-shown={shown} className={className}>
      {children}
    </div>
  );
}

export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("reveal-item", className)}>{children}</div>;
}
