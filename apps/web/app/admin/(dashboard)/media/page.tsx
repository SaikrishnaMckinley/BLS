import Image from "next/image";

import { AdminPageHeader } from "@/components/admin/shell";
import { getAdminMedia } from "@/lib/admin/stats";

export default async function AdminMediaPage() {
  const media = await getAdminMedia();

  return (
    <>
      <AdminPageHeader title="Media library" />
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {media.map((m) => (
          <figure key={m.id} className="overflow-hidden rounded-md border border-line bg-white shadow-soft">
            <div className="relative aspect-[4/3] bg-parchment">
              <Image src={m.path} alt={m.alt} fill sizes="240px" className="object-cover" />
            </div>
            <figcaption className="space-y-1 p-3">
              <p className="truncate font-mono text-[0.6875rem] text-stone">{m.slug}</p>
              <p className="line-clamp-2 text-sm text-ink">{m.alt}</p>
              <p className="font-caps text-[0.625rem] tracking-[0.14em] text-stone uppercase">
                {m.category} · {m.width}×{m.height}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
