import "server-only";
import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";

export const derive = promisify(scrypt) as (password: string, salt: string, length: number) => Promise<Buffer>;

/** Same format as scripts/create-admin.mjs: "salt:hash". */
export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${(await derive(password, salt, 64)).toString("hex")}`;
}
