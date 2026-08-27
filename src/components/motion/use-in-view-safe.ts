"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Scroll-triggered reveals, with a floor under them.
 *
 * Motion's `whileInView` holds its subject at `opacity: 0` until an
 * IntersectionObserver reports it, and a browser that is not painting the page
 * never reports anything — a tab restored at launch, a window opened in the
 * background, a compositor that has been parked. Every photograph on this site
 * sits inside one of these wrappers, so a silent observer does not cost an
 * animation, it costs the photographs: the page comes up with its layout and
 * its text and no images anywhere.
 *
 * So the observer is the fast path here, not the only path. The element's own
 * rectangle is read on scroll, on resize, when the page is restored or made
 * visible, and once on a short timer — none of which needs the observer, or an
 * animation frame. The worst a dead observer can now cost is the entrance
 * animation itself.
 */
export function useInViewSafe(
  ref: RefObject<HTMLElement | null>,
  margin = 80,
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let settled = false;

    function show() {
      if (settled) return;
      settled = true;
      setInView(true);
      stop();
    }

    // Fails open on purpose. A viewport or a box we cannot measure is one we
    // cannot rule on, and the cost of guessing wrong in the two directions is
    // not symmetric: guess "visible" and an entrance animation is skipped,
    // guess "hidden" and a photograph is gone.
    function check() {
      const height = window.innerHeight;
      if (!height) return show();
      const box = el!.getBoundingClientRect();
      if (!box.width && !box.height) return show();
      if (box.top < height - margin && box.bottom > margin) show();
    }

    function stop() {
      observer?.disconnect();
      clearTimeout(timer);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.removeEventListener("pageshow", check);
      document.removeEventListener("visibilitychange", check);
    }

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              if (entries.some((entry) => entry.isIntersecting)) show();
            },
            { rootMargin: `-${margin}px` },
          );
    observer?.observe(el);

    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check, { passive: true });
    window.addEventListener("pageshow", check);
    document.addEventListener("visibilitychange", check);
    const timer = setTimeout(check, 900);

    return stop;
  }, [ref, margin]);

  return inView;
}
