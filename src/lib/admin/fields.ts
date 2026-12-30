import "server-only";
import { all } from "@/lib/db";
import type { Field, Resource } from "./resources";

/** Fills in choices that live in the database, such as the product categories. */
export async function loadFields(resource: Resource): Promise<Field[]> {
  if (!resource.fields.some((f) => f.from === "categories")) return resource.fields;
  const rows = await all("SELECT slug, name FROM categories ORDER BY sort, id");
  const options = rows.map((r) => ({ value: String(r.slug), label: String(r.name) }));
  return resource.fields.map((f) => (f.from === "categories" ? { ...f, options } : f));
}
