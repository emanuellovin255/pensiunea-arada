"use client";

import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

/**
 * next/image with its inline `color: transparent` taken back off. See
 * `@/lib/image-style` for why that attribute is worth removing; the class
 * below does the same job from the stylesheet.
 *
 * It has to be a client component. A style object handed to `<Image>` from a
 * server component is serialised on the way across, and a key whose value is
 * `undefined` does not survive that trip — so the override has to be built
 * here, on the same side of the boundary as the merge that consumes it.
 */
export function Photo({ alt, style, className, ...props }: ImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      style={{ ...style, color: undefined }}
      className={cn("text-transparent", className)}
    />
  );
}
