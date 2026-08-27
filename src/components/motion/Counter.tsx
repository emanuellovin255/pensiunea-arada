"use client";

import { useEffect, useRef } from "react";
import { useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { useInViewSafe } from "@/components/motion/use-in-view-safe";

export function Counter({
  to,
  suffix = "",
  className,
}: {
  to: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInViewSafe(ref, 60);
  const reduced = useReducedMotion();
  const value = useMotionValue(0);
  const spring = useSpring(value, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (inView) value.set(to);
  }, [inView, to, value]);

  useEffect(() => {
    if (reduced) {
      if (ref.current) ref.current.textContent = `${to}${suffix}`;
      return;
    }
    return spring.on("change", (latest) => {
      if (ref.current)
        ref.current.textContent = `${Math.round(latest)}${suffix}`;
    });
  }, [spring, suffix, reduced, to]);

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  );
}
