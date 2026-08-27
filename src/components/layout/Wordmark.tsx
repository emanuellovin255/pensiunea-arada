import { cn } from "@/lib/utils";

/**
 * A typeset version of the pension's logo: the amber door, the wordmark, the
 * horizon line under it and the three classification stars. Drawn rather than
 * loaded as the PNG because the original artwork sets ARADA in white, which
 * disappears on the site's light sections — here the letters inherit
 * currentColor and only the door and the stars stay amber.
 *
 * Sized by font-size, so callers pass a text size rather than a height.
 */
export function Wordmark({
  className,
  label = "Pensiunea Arada",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <span
      className={cn("inline-flex flex-col items-stretch", className)}
      role="img"
      aria-label={label}
    >
      <span className="flex items-end gap-[0.42em]">
        <svg
          viewBox="0 0 32 44"
          className="h-[1.7em] w-auto shrink-0 text-amber"
          fill="currentColor"
          aria-hidden
        >
          <path d="M16 0C7.163 0 0 7.163 0 16v28h32V16C32 7.163 24.837 0 16 0Z" />
        </svg>
        <span className="text-[1.15em] leading-none font-black tracking-[0.26em]">
          ARADA
        </span>
      </span>
      <span className="mt-[0.28em] h-px w-full bg-amber" />
      <span className="mt-[0.32em] flex justify-end gap-[0.18em] text-amber">
        {[0, 1, 2].map((i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className="size-[0.62em]"
            fill="currentColor"
            aria-hidden
          >
            <path d="m12 1.6 3.1 6.9 7.5.8-5.6 5 1.6 7.4L12 18l-6.6 3.7L7 14.3l-5.6-5 7.5-.8L12 1.6Z" />
          </svg>
        ))}
      </span>
    </span>
  );
}
