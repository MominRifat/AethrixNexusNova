import "server-only";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { isOverLimit, one, run } from "./db";
import { derive, hashPassword } from "./password";

const COOKIE = "ann_admin";
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;
const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

async function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  const expected = Buffer.from(hash, "hex");
  const actual = await derive(password, salt, 64);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export async function clientIp() {
  return (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
}

/** Returns an error message, or null when the login worked and the session cookie is set. */
export async function logIn(email: string, password: string): Promise<string | null> {
  const window = 15 * 60 * 1000;
  const blocked = [
    await isOverLimit(`login:ip:${await clientIp()}`, 10, window),
    await isOverLimit(`login:email:${email}`, 10, window),
  ];
  if (blocked.includes(true)) return "Too many tries. Wait 15 minutes, then try again.";

  const admin = await one("SELECT id, password FROM admins WHERE email = ?", [email]);
  // Checking a throwaway hash keeps the timing the same for unknown emails.
  const ok = await verifyPassword(password, String(admin?.password ?? `${"0".repeat(32)}:${"0".repeat(128)}`));
  if (!admin || !ok) return "That email and password don't match.";

  const token = randomBytes(32).toString("hex");
  const expires = Date.now() + SESSION_MS;
  await run("DELETE FROM sessions WHERE expires_at < ?", [Date.now()]);
  await run("INSERT INTO sessions (token, admin_id, expires_at) VALUES (?, ?, ?)", [sha256(token), admin.id, expires]);
  await run("DELETE FROM attempts WHERE key = ?", [`login:email:${email}`]);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(expires),
  });
  return null;
}

export async function logOut() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await run("DELETE FROM sessions WHERE token = ?", [sha256(token)]);
  jar.delete(COOKIE);
}

export const getAdmin = cache(async () => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const row = await one(
    "SELECT a.id, a.email FROM sessions s JOIN admins a ON a.id = s.admin_id WHERE s.token = ? AND s.expires_at > ?",
    [sha256(token), Date.now()]
  );
  return row ? { id: Number(row.id), email: String(row.email) } : null;
});

/** Call this first in every admin page and every admin action. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

export async function changePassword(adminId: number, current: string, next: string): Promise<string | null> {
  const admin = await one("SELECT password FROM admins WHERE id = ?", [adminId]);
  if (!admin || !(await verifyPassword(current, String(admin.password)))) return "The current password is not right.";
  if (next.length < 10) return "Use at least 10 characters for the new password.";
  await run("UPDATE admins SET password = ? WHERE id = ?", [await hashPassword(next), adminId]);
  const token = (await cookies()).get(COOKIE)?.value ?? "";
  await run("DELETE FROM sessions WHERE admin_id = ? AND token <> ?", [adminId, sha256(token)]);
  return null;
}
