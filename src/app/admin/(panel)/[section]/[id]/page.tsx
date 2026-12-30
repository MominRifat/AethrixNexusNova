import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { AdminForm, DeleteButton, FieldInput } from "@/components/admin/forms";
import { ButtonLink } from "@/components/ui/Button";
import { loadFields } from "@/lib/admin/fields";
import { RESOURCES } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth";
import { one } from "@/lib/db";
import { deleteItem, saveItem } from "../../../actions";

type Props = { params: Promise<{ section: string; id: string }> };

export default async function EditPage({ params }: Props) {
  await requireAdmin();
  const { section, id } = await params;
  if (!Object.hasOwn(RESOURCES, section)) notFound();
  const resource = RESOURCES[section];
  const isNew = id === "new";
  const row = isNew ? undefined : await one(`SELECT * FROM ${resource.table} WHERE id = ?`, [Number(id) || 0]);
  if (!isNew && !row) notFound();
  const fields = await loadFields(resource);
  const itemId = row ? Number(row.id) : null;
  const name = row ? String(row[resource.label]) : "";

  return (
    <div className="max-w-3xl">
      <Link href={`/admin/${section}`} className="inline-flex min-h-11 items-center gap-2 font-medium text-brand hover:underline">
        <ArrowLeft size={17} aria-hidden="true" /> {resource.title}
      </Link>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl">{row ? name : `Add ${resource.singular}`}</h1>
        {row && resource.path && Boolean(row.published) && (
          <ButtonLink href={`${resource.path}${row.slug}`} target="_blank" variant="line">
            See it live <ExternalLink size={16} aria-hidden="true" />
          </ButtonLink>
        )}
      </div>
      <section className="mt-6 rounded-xl border border-line bg-paper p-6 sm:p-8">
        <AdminForm action={saveItem.bind(null, section, itemId)} submitLabel={row ? "Save changes" : `Add ${resource.singular}`}>
          {fields.map((f) => (
            <FieldInput key={f.name} field={f} value={row ? String(row[f.name] ?? "") : (f.initial ?? "")} />
          ))}
        </AdminForm>
      </section>
      {itemId !== null && (
        <div className="mt-6">
          <DeleteButton action={deleteItem.bind(null, section, itemId)} name={name} />
        </div>
      )}
    </div>
  );
}
