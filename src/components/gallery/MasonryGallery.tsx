"use client";

import { Photo } from "@/components/ui/Photo";
import { useMemo, useRef, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { useInViewSafe } from "@/components/motion/use-in-view-safe";
import type { GalleryItem } from "@/data/gallery";
import { galleryFilters } from "@/data/gallery";
import { Lightbox } from "@/components/gallery/Lightbox";
import { cn } from "@/lib/utils";
import { ui, fill } from "@/content/ui";
import { blurBackdrop } from "@/lib/image-style";

type FilterId = (typeof galleryFilters)[number]["id"];

export function MasonryGallery({
  items,
  showFilters = true,
}: {
  items: GalleryItem[];
  showFilters?: boolean;
}) {
  const [filter, setFilter] = useState<FilterId>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = useMemo(
    () =>
      filter === "all" ? items : items.filter((i) => i.tag === filter),
    [items, filter],
  );

  const labelFor = (id: FilterId) => {
    if (id === "all") return ui.gallery.filterAll;
    if (id === "camere") return ui.gallery.filterCamere;
    if (id === "bai") return ui.gallery.filterBai;
    return ui.gallery.filterExterior;
  };

  return (
    <>
      {showFilters && (
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {galleryFilters.map(({ id, count }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setFilter(id);
                setOpenIndex(null);
              }}
              aria-pressed={filter === id}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                filter === id ? "text-ink" : "text-bone/60 hover:text-bone",
              )}
            >
              {filter === id && (
                <motion.span
                  layoutId="gallery-filter-pill"
                  className="absolute inset-0 rounded-full bg-bone"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">
                {labelFor(id)}
                <span className="ml-1.5 tabular-nums opacity-45">{count}</span>
              </span>
            </button>
          ))}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {fill(ui.gallery.countLabel, { n: visible.length })}
      </p>

      <div className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
        {visible.map((item, i) => (
          <Tile
            key={item.src}
            item={item}
            index={i}
            onOpen={() => setOpenIndex(i)}
          />
        ))}
      </div>

      <Lightbox
        items={visible}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </>
  );
}

function Tile({
  item,
  index,
  onOpen,
}: {
  item: GalleryItem;
  index: number;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const shown = useInViewSafe(ref, 40);

  return (
    <motion.button
      ref={ref}
      type="button"
      // Layout only — the fade-in is the CSS reveal, so a stalled frame loop
      // can cost the animation but never the photograph.
      layout
      data-shown={shown}
      style={
        {
          "--reveal-delay": `${Math.min(index, 8) * 0.03}s`,
          ...blurBackdrop(item.blurDataURL),
        } as CSSProperties
      }
      onClick={onOpen}
      className="reveal group mb-3 block w-full cursor-zoom-in overflow-hidden rounded-xl bg-ink-soft bg-cover bg-center md:mb-4"
      aria-label={item.alt}
    >
      <Photo
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 48vw"
        loading={index < 8 ? "eager" : "lazy"}
        className="h-auto w-full transition-transform duration-[0.9s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
      />
    </motion.button>
  );
}
