"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import sharp from "sharp";
import { loadFields } from "@/lib/admin/fields";
import { RESOURCES, SETTING_FIELDS, type Field, type Resource } from "@/lib/admin/resources";
import { changePassword, logIn, logOut, requireAdmin } from "@/lib/auth";
import { one, run } from "@/lib/db";
import { LEAD_STATUSES, ORDER_STATUSES } from "@/lib/store-types";

export interface FormState {
  error?: string;
  ok?: string;
}

const text = (data: FormData, name: string) => String(data.get(name) ?? "").trim();
const isSafeLink = (value: string) => /^(https?:\/\/|\/(?!\/))/i.test(value);
const slugify = (value: string) =>
  value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

export async function loginAction(_: FormState, data: FormData): Promise<FormState> {
  const error = await logIn(text(data, "email").toLowerCase(), String(data.get("password") ?? ""));
  if (error) return { error };
  redirect("/admin");
}

export async function logoutAction() {
  await logOut();
  redirect("/admin/login");
}

async function saveImage(file: File): Promise<string> {
  const data = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 50_000_000 })
    .rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80, effort: 6, smartSubsample: true })
    .toBuffer();
  const id = randomUUID();
  await run("INSERT INTO media (id, data) VALUES (?, ?)", [id, new Uint8Array(data)]);
  return `/media/${id}`;
}

async function removeImage(url: string) {
  if (url.startsWith("/media/")) await run("DELETE FROM media WHERE id = ?", [url.slice(7)]);
}

const hasImage = (resource: Resource) => resource.fields.some((f) => f.type === "image");

type Parsed = { value: string | number | null } | { error: string };

function parse(field: Field, data: FormData): Parsed {
  if (field.type === "checkbox") return { value: data.get(field.name) ? 1 : 0 };
  const raw = text(data, field.name);
  if (field.required && !raw) return { error: `${field.label} is needed.` };
  if (field.type === "number") {
    if (!raw) return { value: field.name === "sort" ? 0 : null };
    const n = Number(raw);
    return Number.isInteger(n) && n >= 0 ? { value: n } : { error: `${field.label} must be a whole number.` };
  }
  if (field.type === "url" && raw && !isSafeLink(raw)) return { error: `${field.label} must start with https://` };
  if (field.type === "select" && !field.options?.some((o) => o.value === raw)) return { error: `Choose a ${field.label.toLowerCase()}.` };
  return { value: raw };
}

export async function saveItem(key: string, id: number | null, _: FormState, data: FormData): Promise<FormState> {
  await requireAdmin();
  const resource = Object.hasOwn(RESOURCES, key) ? RESOURCES[key] : null;
  if (!resource) return { error: "Unknown section." };

  const values: Record<string, string | number | null> = {};
  for (const field of await loadFields(resource)) {
    if (field.type === "image") continue;
    const parsed = parse(field, data);
    if ("error" in parsed) return parsed;
    values[field.name] = parsed.value;
  }
  if (resource.fields.some((f) => f.type === "slug")) {
    values.slug = slugify(String(values.slug || values[resource.label]));
    if (!values.slug) return { error: "Write a web address in English letters, for example my-product." };
    const taken = await one(`SELECT id FROM ${resource.table} WHERE slug = ? AND id <> ?`, [values.slug, id ?? 0]);
    if (taken) return { error: "Another item already uses this web address. Choose a different one." };
  }

  const before = id ? await one(`SELECT * FROM ${resource.table} WHERE id = ?`, [id]) : undefined;
  if (id && !before) return { error: "This item no longer exists." };
  const file = data.get("image");
  if (file instanceof File && file.size > 0) {
    try {
      values.image = await saveImage(file);
    } catch {
      return { error: "That picture could not be read. Try a JPG, PNG or WebP file." };
    }
  } else if (data.get("removeImage")) values.image = "";

  const columns = Object.keys(values);
  if (id) {
    await run(`UPDATE ${resource.table} SET ${columns.map((c) => `${c} = :${c}`).join(", ")} WHERE id = :id`, { ...values, id });
    if (key === "categories" && before?.slug !== values.slug) {
      await run("UPDATE products SET category = ? WHERE category = ?", [values.slug, String(before?.slug)]);
    }
    if ("image" in values) await removeImage(String(before?.image ?? ""));
  } else {
    await run(`INSERT INTO ${resource.table} (${columns.join(", ")}) VALUES (${columns.map((c) => `:${c}`).join(", ")})`, values);
  }
  revalidatePath("/", "layout");
  redirect(`/admin/${key}?saved=1`);
}

export async function deleteItem(key: string, id: number) {
  await requireAdmin();
  const resource = Object.hasOwn(RESOURCES, key) ? RESOURCES[key] : null;
  if (!resource) return;
  if (key === "categories") {
    const used = await one("SELECT 1 FROM products p JOIN categories c ON c.slug = p.category WHERE c.id = ?", [id]);
    if (used) redirect("/admin/categories?used=1");
  }
  const row = await one(`DELETE FROM ${resource.table} WHERE id = ? RETURNING *`, [id]);
  if (hasImage(resource)) await removeImage(String(row?.image ?? ""));
  revalidatePath("/", "layout");
  redirect(`/admin/${key}`);
}

export async function setOrderStatus(id: number, data: FormData) {
  await requireAdmin();
  const status = text(data, "status");
  if (!ORDER_STATUSES.some((s) => s === status)) return;
  await run("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
  revalidatePath("/admin", "layout");
}

/** The price agreed with the customer. An empty box takes it away again. */
export async function setFinalPrice(id: number, _: FormState, data: FormData): Promise<FormState> {
  await requireAdmin();
  const raw = text(data, "final_price");
  const price = raw ? Number(raw) : null;
  if (price !== null && (!Number.isInteger(price) || price < 0 || price > 100_000_000)) return { error: "Write a whole number in taka." };
  await run("UPDATE orders SET final_price = ? WHERE id = ?", [price, id]);
  revalidatePath("/admin", "layout");
  return { ok: "Final price saved." };
}

export async function setLeadStatus(id: number, data: FormData) {
  await requireAdmin();
  const status = text(data, "status");
  if (!LEAD_STATUSES.some((s) => s === status)) return;
  await run("UPDATE leads SET status = ? WHERE id = ?", [status, id]);
  revalidatePath("/admin", "layout");
}

export async function saveSettings(_: FormState, data: FormData): Promise<FormState> {
  await requireAdmin();
  const values = Object.fromEntries(SETTING_FIELDS.map((f) => [f.name, text(data, f.name)]));
  if (!/^\S+@\S+\.\S+$/.test(values.email)) return { error: "Write a working contact email." };
  values.whatsapp = values.whatsapp.replace(/\D/g, "");
  for (const name of ["announcementLink", "facebook", "linkedin"]) {
    if (values[name] && !isSafeLink(values[name])) return { error: "Links must start with https:// or /" };
  }
  for (const [key, value] of Object.entries(values)) {
    await run("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value", [key, value]);
  }
  revalidatePath("/", "layout");
  return { ok: "Saved. The website is updated." };
}

export async function passwordAction(_: FormState, data: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const error = await changePassword(admin.id, String(data.get("current") ?? ""), String(data.get("next") ?? ""));
  return error ? { error } : { ok: "Password changed. Other devices are signed out." };
}
