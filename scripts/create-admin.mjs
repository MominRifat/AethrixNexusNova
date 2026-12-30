// Creates an admin login, or sets a new password for an existing one.
// Run it yourself: npm run admin:create
import { randomBytes, scryptSync } from "node:crypto";
import { mkdirSync } from "node:fs";
import { createInterface } from "node:readline";
import { createClient } from "@libsql/client";

try {
  process.loadEnvFile(".env.local");
} catch {
  // No .env.local: use the local database file.
}

function ask(question, hidden = false) {
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      if (hidden) process.stdout.write("\n");
      resolve(answer);
    });
    if (hidden) rl._writeToOutput = () => {};
  });
}

const email = (process.env.ADMIN_EMAIL || (await ask("Admin email: "))).trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD || (await ask("Password, at least 10 characters (typing stays hidden): ", true));

if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 10) {
  console.error("Use a real email address and a password of at least 10 characters.");
  process.exit(1);
}

const url = process.env.DATABASE_URL || process.env.TURSO_DATABASE_URL;
if (!url) mkdirSync("data", { recursive: true });
const db = createClient({ url: url || "file:data/aethrix.db", authToken: process.env.DATABASE_AUTH_TOKEN || process.env.TURSO_AUTH_TOKEN });
const salt = randomBytes(16).toString("hex");
const hash = `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;

await db.execute(
  "CREATE TABLE IF NOT EXISTS admins (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL UNIQUE, password TEXT NOT NULL)"
);
await db.execute({
  sql: "INSERT INTO admins (email, password) VALUES (?, ?) ON CONFLICT(email) DO UPDATE SET password = excluded.password",
  args: [email, hash],
});
console.log(`Done. Sign in at /admin with ${email}.`);
