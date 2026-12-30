"use server";

import { randomInt } from "node:crypto";
import { after } from "next/server";
import { z } from "zod";
import { clientIp } from "@/lib/auth";
import { isOverLimit, isTemporaryDatabase, run } from "@/lib/db";
import { notifyTeam } from "@/lib/notify";
import { getProducts } from "@/lib/store";
import { taka } from "@/lib/store-types";

const NOT_SENT = "We could not save this right now. Please email us or call us instead.";

/** Without a lasting database the email is the only copy, so it has to arrive before we say it worked. */
async function isKept(subject: string, text: string, replyTo: string) {
  try {
    const isEmailed = await notifyTeam(subject, text, replyTo);
    return isEmailed || !isTemporaryDatabase;
  } catch (error) {
    console.error("Email to the team failed", error);
    return !isTemporaryDatabase;
  }
}

export interface OrderState {
  error?: string;
  number?: string;
}

const OrderSchema = z.object({
  name: z.string().trim().min(2, "Write your name.").max(100),
  phone: z.string().trim().regex(/^\+?[\d\s-]{10,18}$/, "Write a phone number we can call, like 01XXXXXXXXX."),
  email: z.union([z.literal(""), z.email().max(120)], "Check your email address."),
  company: z.string().trim().max(120),
  note: z.string().trim().max(2000),
  /** The price a customer asks for. Empty on a normal order. */
  offer: z.union([z.literal("").transform(() => null), z.coerce.number().int().min(1).max(100_000_000)], "Write your price in taka, numbers only."),
  items: z
    .array(z.object({ slug: z.string().max(100), choices: z.array(z.string().max(120)).max(12) }))
    .min(1, "Your cart is empty.")
    .max(20),
});

export interface SubscribeState {
  error?: string;
  isDone?: boolean;
}

export async function subscribe(_: SubscribeState, data: FormData): Promise<SubscribeState> {
  if (data.get("website")) return { isDone: true };
  const email = z.email().max(120).safeParse(String(data.get("email") ?? "").trim().toLowerCase());
  if (!email.success) return { error: "Check your email address." };
  if (await isOverLimit(`subscribe:${await clientIp()}`, 8, 60 * 60 * 1000)) return { error: "Too many tries. Try again in an hour." };
  await run("INSERT OR IGNORE INTO subscribers (email) VALUES (?)", [email.data]);
  if (isTemporaryDatabase && !(await isKept("New newsletter reader", email.data, email.data))) return { error: NOT_SENT };
  return { isDone: true };
}

/** Prices are always worked out here from the database, never taken from the browser. */
export async function placeOrder(_: OrderState, data: FormData): Promise<OrderState> {
  if (data.get("website")) return { number: "ANN-000000" };
  let items: unknown = [];
  try {
    items = JSON.parse(String(data.get("items") ?? "[]"));
  } catch {
    return { error: "Your cart could not be read. Reload the page and try again." };
  }
  const field = (name: string) => String(data.get(name) ?? "");
  const parsed = OrderSchema.safeParse({
    name: field("name"),
    phone: field("phone"),
    email: field("email").trim(),
    company: field("company"),
    note: field("note"),
    offer: field("offer").trim(),
    items,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  if (await isOverLimit(`order:${await clientIp()}`, 8, 60 * 60 * 1000)) {
    return { error: "Several orders came from here already. Try again in an hour, or send us a message." };
  }

  const products = await getProducts();
  const lines: { name: string; slug: string; choices: string[]; price: number | null }[] = [];
  for (const item of parsed.data.items) {
    const product = products.find((p) => p.slug === item.slug);
    if (!product) return { error: "One item in your cart is no longer sold. Remove it and try again." };
    const chosen = product.options.map((o, i) => ({
      name: o.name,
      choice: o.choices.find((c) => c.label === item.choices[i]) ?? o.choices[0],
    }));
    lines.push({
      name: product.name,
      slug: product.slug,
      choices: chosen.map((c) => `${c.name}: ${c.choice.label}`),
      price: product.price === null ? null : product.price + chosen.reduce((sum, c) => sum + c.choice.add, 0),
    });
  }
  const total = lines.reduce((sum, l) => sum + (l.price ?? 0), 0);
  const number = `ANN-${new Date().toISOString().slice(2, 10).replaceAll("-", "")}-${randomInt(1000, 10000)}`;
  const { name, phone, email, company, note, offer } = parsed.data;
  await run(
    "INSERT INTO orders (number, name, phone, email, company, note, items, total, offer) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [number, name, phone, email, company, note, JSON.stringify(lines), total, offer]
  );

  const list = lines.map((l) => `- ${l.name} (${l.choices.join(", ")}): ${l.price === null ? "to quote" : `from ${taka(l.price)}`}`);
  const send = () =>
    isKept(
      offer ? `${name} asks for ${taka(offer)} (${number})` : `New order ${number} from ${name}`,
      [name, phone, email, company, "", ...list, "", `Listed from ${taka(total)}`, offer && `Customer's price: ${taka(offer)}. Call them to agree it before you start.`, "", note].filter((l) => l !== null).join("\n"),
      email
    );
  if (!isTemporaryDatabase) after(send);
  else if (!(await send())) return { error: NOT_SENT };
  return { number };
}
