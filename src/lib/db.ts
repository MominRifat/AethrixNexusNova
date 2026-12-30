import "server-only";
import { mkdirSync } from "node:fs";
import { createClient, type Client, type InArgs, type Row } from "@libsql/client";
import { hashPassword } from "./password";
import { seed, seedBanners, seedConceptImages, seedLogos } from "./seed";

/**
 * One database for everything. Locally it is a file in ./data. In production set DATABASE_URL and
 * DATABASE_AUTH_TOKEN (for example a Turso database); the SQL is the same. Turso's Vercel integration
 * fills in the TURSO_ names by itself.
 */
const DATABASE_URL = process.env.DATABASE_URL || process.env.TURSO_DATABASE_URL;
const DATABASE_AUTH_TOKEN = process.env.DATABASE_AUTH_TOKEN || process.env.TURSO_AUTH_TOKEN;

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL UNIQUE, name TEXT NOT NULL, category TEXT NOT NULL,
    summary TEXT NOT NULL DEFAULT '', description TEXT NOT NULL DEFAULT '', features TEXT NOT NULL DEFAULT '',
    options TEXT NOT NULL DEFAULT '', price INTEGER, old_price INTEGER, badge TEXT NOT NULL DEFAULT '',
    preview TEXT NOT NULL DEFAULT '', image TEXT NOT NULL DEFAULT '', demo_url TEXT NOT NULL DEFAULT '',
    featured INTEGER NOT NULL DEFAULT 0, published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL UNIQUE, name TEXT NOT NULL, menu TEXT NOT NULL DEFAULT '',
    summary TEXT NOT NULL DEFAULT '', icon TEXT NOT NULL DEFAULT 'dashboard',
    published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS slides (
    id INTEGER PRIMARY KEY AUTOINCREMENT, tab TEXT NOT NULL, title TEXT NOT NULL, summary TEXT NOT NULL DEFAULT '',
    price INTEGER, button TEXT NOT NULL DEFAULT '', link TEXT NOT NULL DEFAULT '', theme TEXT NOT NULL DEFAULT 'navy',
    art TEXT NOT NULL DEFAULT 'all', image TEXT NOT NULL DEFAULT '',
    published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL, summary TEXT NOT NULL DEFAULT '',
    includes TEXT NOT NULL DEFAULT '', estimate TEXT NOT NULL DEFAULT '', scene TEXT NOT NULL DEFAULT '1',
    published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS faqs (
    id INTEGER PRIMARY KEY AUTOINCREMENT, question TEXT NOT NULL, answer TEXT NOT NULL,
    published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS team (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, role TEXT NOT NULL DEFAULT '', bio TEXT NOT NULL DEFAULT '',
    image TEXT NOT NULL DEFAULT '', published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL, summary TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL DEFAULT '', image TEXT NOT NULL DEFAULT '', url TEXT NOT NULL DEFAULT '',
    published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS logos (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, image TEXT NOT NULL DEFAULT '',
    published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS banners (
    id INTEGER PRIMARY KEY AUTOINCREMENT, layout TEXT NOT NULL, title TEXT NOT NULL, summary TEXT NOT NULL DEFAULT '',
    button TEXT NOT NULL DEFAULT '', link TEXT NOT NULL DEFAULT '', image TEXT NOT NULL DEFAULT '',
    published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL UNIQUE, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, role TEXT NOT NULL DEFAULT '', quote TEXT NOT NULL,
    image TEXT NOT NULL DEFAULT '', published INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT, number TEXT NOT NULL UNIQUE, name TEXT NOT NULL, phone TEXT NOT NULL,
    email TEXT NOT NULL, company TEXT NOT NULL DEFAULT '', note TEXT NOT NULL DEFAULT '', items TEXT NOT NULL,
    total INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'new', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL, company TEXT NOT NULL DEFAULT '',
    scope TEXT NOT NULL, budget TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS media (id TEXT PRIMARY KEY, data BLOB NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL UNIQUE, password TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, admin_id INTEGER NOT NULL, expires_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS attempts (key TEXT PRIMARY KEY, count INTEGER NOT NULL, reset_at INTEGER NOT NULL)`,
];

/** Columns added after a table was first made. Databases that already exist get them on the next start. */
const NEW_COLUMNS = [
  { table: "orders", name: "offer", type: "INTEGER" },
  { table: "orders", name: "final_price", type: "INTEGER" },
  { table: "team", name: "portfolio", type: "TEXT NOT NULL DEFAULT ''" },
  { table: "team", name: "github", type: "TEXT NOT NULL DEFAULT ''" },
];

async function addNewColumns(client: Client) {
  for (const { table, name, type } of NEW_COLUMNS) {
    const has = async () => (await client.execute(`PRAGMA table_info(${table})`)).rows.some((r) => r.name === name);
    if (await has()) continue;
    try {
      await client.execute(`ALTER TABLE ${table} ADD COLUMN ${name} ${type}`);
    } catch (error) {
      if (!(await has())) throw error; // Another server starting at the same time may have added it first.
    }
  }
}

/** True on a host whose disk is wiped between runs, when no real database has been connected. */
export const isTemporaryDatabase = Boolean(process.env.VERCEL) && !DATABASE_URL;

/** Makes the first admin login from ADMIN_EMAIL and ADMIN_PASSWORD. Does nothing once an admin exists. */
async function createFirstAdmin(client: Client) {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;
  if ((await client.execute("SELECT 1 FROM admins LIMIT 1")).rows.length > 0) return;
  if (password.length < 10) {
    console.error("ADMIN_PASSWORD needs at least 10 characters. No admin login was made.");
    return;
  }
  await client.execute({
    sql: "INSERT OR IGNORE INTO admins (email, password) SELECT ?, ? WHERE NOT EXISTS (SELECT 1 FROM admins)",
    args: [email, await hashPassword(password)],
  });
}

async function connect(): Promise<Client> {
  let url = DATABASE_URL;
  if (!url) {
    if (isTemporaryDatabase) url = "file:/tmp/aethrix.db";
    else {
      mkdirSync("data", { recursive: true });
      url = "file:data/aethrix.db";
    }
  }
  const client = createClient({ url, authToken: DATABASE_AUTH_TOKEN });
  await client.batch(SCHEMA, "write");
  await addNewColumns(client);
  // Claiming the marker first means only one of several starting servers does the seeding.
  const claim = async (key: string) => (await client.execute({ sql: "INSERT OR IGNORE INTO meta (key, value) VALUES (?, '1')", args: [key] })).rowsAffected > 0;
  if (await claim("seeded")) await seed(client);
  // Added later, so databases that already exist get it too.
  if (await claim("seeded-logos")) await seedLogos(client);
  if (await claim("seeded-banners")) await seedBanners(client);
  if (await claim("seeded-concept-images")) await seedConceptImages(client);
  await createFirstAdmin(client);
  return client;
}

const store = globalThis as unknown as { __db?: Promise<Client>; __dbSchema?: string };
const schemaKey = SCHEMA.join() + JSON.stringify(NEW_COLUMNS);

function db(): Promise<Client> {
  // While developing, a changed table list has to reach a server that is already running.
  if (store.__dbSchema !== schemaKey) store.__db = undefined;
  store.__dbSchema = schemaKey;
  store.__db ??= connect().catch((error) => {
    store.__db = undefined;
    throw error;
  });
  return store.__db;
}

export async function all(sql: string, args: InArgs = []): Promise<Row[]> {
  return (await (await db()).execute({ sql, args })).rows;
}

export async function one(sql: string, args: InArgs = []): Promise<Row | undefined> {
  return (await all(sql, args))[0];
}

export async function run(sql: string, args: InArgs = []) {
  return (await db()).execute({ sql, args });
}

/** Counts a hit against a key and says whether it is over the limit for the time window. */
export async function isOverLimit(key: string, max: number, windowMs: number): Promise<boolean> {
  const now = Date.now();
  const row = await one(
    `INSERT INTO attempts (key, count, reset_at) VALUES (:key, 1, :reset)
     ON CONFLICT(key) DO UPDATE SET
       count = CASE WHEN reset_at < :now THEN 1 ELSE count + 1 END,
       reset_at = CASE WHEN reset_at < :now THEN :reset ELSE reset_at END
     RETURNING count`,
    { key, now, reset: now + windowMs }
  );
  return Number(row?.count ?? 0) > max;
}
