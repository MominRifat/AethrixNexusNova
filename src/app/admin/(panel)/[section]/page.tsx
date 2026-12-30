import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { RESOURCES } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth";
import { all } from "@/lib/db";
import { taka } from "@/lib/store-types";

type Props = { params: Promise<{ section: string }>; searchParams: Promise<{ saved?: string; used?: string }> };

export default async function SectionPage({ params, searchParams }: Props) {
  await requireAdmin();
  const { section } = await params;
  if (!Object.hasOwn(RESOURCES, section)) notFound();
  const resource = RESOURCES[section];
  const rows = await all(`SELECT * FROM ${resource.table} ORDER BY ${resource.order}`);
  const { saved, used } = await searchParams;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl">{resource.title}</h1>
        <ButtonLink href={`/admin/${section}/new`}>
          <Plus size={18} aria-hidden="true" /> Add {resource.singular}
        </ButtonLink>
      </div>
      {saved && (
        <p role="status" className="mt-5 rounded-[10px] bg-[#e5f6ee] px-4 py-3 font-medium text-ok">
          Saved. The website is updated.
        </p>
      )}
      {used && (
        <p role="alert" className="mt-5 rounded-[10px] bg-[#fdecea] px-4 py-3 font-medium text-danger">
          This category still has products. Move them to another category first, then delete it.
        </p>
      )}
      {rows.length === 0 && <p className="mt-5">Nothing here yet. This part of the website stays hidden until you add a {resource.singular}.</p>}
      <ul className="mt-6 divide-y divide-line rounded-xl border border-line bg-paper">
        {rows.map((r) => (
          <li key={String(r.id)}>
            <Link href={`/admin/${section}/${r.id}`} className="flex items-center justify-between gap-5 px-5 py-4 transition-colors hover:bg-brand-soft">
              <span className="min-w-0">
                <strong className="block font-semibold text-ink">{String(r[resource.label])}</strong>
                <span className="line-clamp-1">{String(r[resource.detail])}</span>
              </span>
              <span className="shrink-0 text-right">
                {"price" in r && <span className="block font-medium text-ink">{r.price == null ? "Ask" : taka(Number(r.price))}</span>}
                <span className={r.published ? "text-ok" : "text-ink-3"}>{r.published ? "On the site" : "Hidden"}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
