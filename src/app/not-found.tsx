import Link from "next/link";
import { ui } from "@/content/ui";
import { Icon } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center justify-center px-6 py-32 text-center">
      <div>
        <p className="eyebrow text-amber">404</p>
        <h1 className="display mt-5 text-[clamp(2rem,6vw,4rem)]">
          {ui.notFound.title}
        </h1>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-bone/55">
          {ui.notFound.body}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-amber px-7 text-sm font-semibold text-ink transition-colors hover:bg-bone"
          >
            <Icon name="ArrowLeft" className="size-4" />
            {ui.notFound.cta}
          </Link>
          <Link
            href="/camere"
            className="inline-flex h-12 items-center rounded-full border border-bone/25 px-7 text-sm font-semibold transition-colors hover:border-bone hover:bg-bone hover:text-ink"
          >
            {ui.nav.units}
          </Link>
        </div>
      </div>
    </section>
  );
}
