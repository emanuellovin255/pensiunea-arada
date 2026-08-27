"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { ui } from "@/content/ui";
import { href } from "@/lib/routes";
import { whatsappUrl } from "@/lib/whatsapp";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/**
 * Always-there action bar on phones. Hidden on the booking page, where the
 * form itself is the call to action.
 */
export function MobileBar() {
  const pathname = usePathname();
  if (pathname === href("booking")) return null;

  const phone = siteConfig.phones[0];
  const item =
    "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[0.6875rem] font-semibold tracking-wide";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-bone/10 bg-ink/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl sm:hidden">
      <div className="flex items-stretch">
        <a href={`tel:${phone.raw}`} className={cn(item, "text-bone/75")}>
          <Icon name="Phone" className="size-5" />
          {ui.common.call}
        </a>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(item, "text-bone/75")}
        >
          <Icon name="MessageCircle" className="size-5" />
          {ui.common.whatsapp}
        </a>
        <Link href={href("booking")} className={cn(item, "bg-amber text-ink")}>
          <Icon name="Calendar" className="size-5" />
          {ui.common.book}
        </Link>
      </div>
    </div>
  );
}
