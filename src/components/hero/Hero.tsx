"use client";

import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { href } from "@/lib/routes";
import { siteConfig } from "@/config/site";
import type { MediaImage } from "@/data/images.generated";
import { HeroMedia } from "@/components/hero/HeroMedia";
import { blurBackdrop } from "@/lib/image-style";
import { SplitText } from "@/components/motion/SplitText";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ui } from "@/content/ui";

export function Hero({
  slides,
  priceFrom,
}: {
  slides: MediaImage[];
  priceFrom: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // The photograph dims as the hero leaves, but the headline, the price and
  // the two buttons hold at full strength the whole way out — fading the thing
  // someone is reading, or about to tap, is the wrong trade.
  const mediaOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [1, 1] : [1, 0.45],
  );

  return (
    <section
      ref={ref}
      className="relative flex flex-col overflow-hidden pt-20 pb-10 md:min-h-[100svh] md:justify-end md:pt-28 md:pb-20"
    >
      {/* Phones only: the first frame's blur placeholder, stretched to fill.
          It is already inlined in the payload, so this tints the copy area
          with the photograph for free rather than dropping it on flat ink. */}
      <div
        aria-hidden
        style={blurBackdrop(slides[0].blurDataURL)}
        className="absolute inset-0 scale-110 bg-cover bg-center opacity-40 md:hidden"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/55 md:hidden"
      />

      {/* Desktop: overhangs the section top and bottom so the parallax drift
          never exposes an edge as the hero scrolls away. Phones: a framed card
          in the flow, above the copy. */}
      <motion.div
        style={{ opacity: mediaOpacity }}
        className="relative z-10 mx-3 mb-7 transform-gpu will-change-[opacity] md:absolute md:inset-0 md:z-0 md:mx-0 md:mb-0"
      >
        <HeroMedia slides={slides} />
      </motion.div>

      <div className="shell relative z-10">
        <p
          className="rise eyebrow flex items-center gap-3 text-amber"
          style={
            {
              "--rise-y": "12px",
              "--rise-dur": "0.7s",
              "--rise-delay": "0.15s",
            } as CSSProperties
          }
        >
          <span className="h-px w-8 bg-amber" />
          {ui.hero.eyebrow}
        </p>

        <SplitText
          lines={ui.hero.titleLines}
          delay={0.25}
          className="display mt-4 max-w-[15ch] text-[clamp(2.15rem,6.6vw,6rem)] md:mt-6"
        />

        <div className="mt-6 grid gap-6 md:mt-10 md:gap-8 md:grid-cols-12 md:items-end">
          <p
            className="rise max-w-xl text-[0.9375rem] leading-relaxed text-bone/75 md:col-span-6 md:text-lg"
            style={{ "--rise-delay": "0.7s" } as CSSProperties}
          >
            {ui.hero.subtitle}
          </p>

          <div
            className="rise flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 md:col-span-6 md:justify-end"
            style={{ "--rise-delay": "0.82s" } as CSSProperties}
          >
            <div className="flex flex-col gap-0.5 sm:mr-4 sm:items-end">
              <span className="text-xs font-medium tracking-wide text-bone/45 uppercase">
                {ui.common.from}
              </span>
              <span className="text-2xl font-extrabold tracking-tight whitespace-nowrap tabular-nums">
                {priceFrom} lei
                <span className="ml-1 text-sm font-medium text-bone/50">
                  {ui.common.perNight}
                </span>
              </span>
            </div>
            <ButtonLink
              href={href("booking")}
              size="lg"
              icon="ArrowRight"
            >
              {ui.hero.ctaPrimary}
            </ButtonLink>
            <ButtonLink
              href={href("units")}
              variant="outline"
              size="lg"
            >
              {ui.hero.ctaSecondary}
            </ButtonLink>
          </div>
        </div>

        <div
          className="rise mt-12 hidden items-center justify-between border-t border-bone/10 pt-6 text-xs text-bone/40 md:mt-16 md:flex"
          style={{ "--rise-y": "0px", "--rise-delay": "1s" } as CSSProperties}
        >
          <span className="flex items-center gap-2">
            <Icon name="ChevronDown" className="size-4 animate-bounce" />
            {ui.common.scrollDown}
          </span>
          <Link
            href={href("contact")}
            className="hidden items-center gap-2 transition-colors hover:text-bone sm:flex"
          >
            <Icon name="MapPin" className="size-3.5" />
            {siteConfig.address.street}, {siteConfig.address.city}
          </Link>
          <a
            href={`tel:${siteConfig.phones[0].raw}`}
            className="flex items-center gap-2 font-semibold transition-colors hover:text-bone"
          >
            <Icon name="Phone" className="size-3.5" />
            {siteConfig.phones[0].display}
          </a>
        </div>
      </div>
    </section>
  );
}
