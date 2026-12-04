import { links } from "@blsa/config";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { getAnnouncement } from "@/lib/data/content";

export async function AnnouncementBar() {
  const announcement = await getAnnouncement();
  return (
    <div className="bg-purple-deep text-ivory">
      <div className="container-page flex h-10 items-center justify-between gap-4 text-[0.8125rem]">
        <p className="hidden font-caps text-[0.6875rem] tracking-[0.2em] text-gold uppercase md:block">America’s First Public School · Est. 1635</p>
        {announcement ? (
          announcement.href ? (
            <Link href={announcement.href} className="group inline-flex min-w-0 items-center gap-2 truncate text-ivory/90 hover:text-ivory">
              <span className="truncate">{announcement.text}</span>
              <span className="hidden items-center gap-1 text-gold sm:inline-flex">
                Read now <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ) : (
            <p className="truncate">{announcement.text}</p>
          )
        ) : (
          <span />
        )}
        <a href={links.home} target="_blank" rel="noreferrer" className="hidden shrink-0 items-center gap-1 font-caps text-[0.6875rem] tracking-[0.16em] text-ivory/75 uppercase hover:text-gold lg:inline-flex">
          bls.org <ArrowUpRight aria-hidden className="size-3" />
        </a>
      </div>
    </div>
  );
}
