import type { Sql } from "./db.ts";

export type BriefingRecord = {
  id: string;
  name: string;
  institution: string;
  role: string;
  email: string;
  corridor: string;
  brief: string;
  reference: string;
};

export type PersistResult =
  | { stored: true; durable: boolean; reference: string }
  | { stored: false; durable: false; reason: string };

const REFERENCE_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const REFERENCE_SUFFIX_LENGTH = 4;
const MAX_REFERENCE_ATTEMPTS = 8;

/**
 * Human friendly briefing reference, e.g. CC-20261231-7K4Q.
 * Date is UTC. Suffix is 4 random uppercase letters or digits.
 */
export function newBriefingReference(now: Date = new Date()): string {
  const y = now.getUTCFullYear().toString().padStart(4, "0");
  const m = (now.getUTCMonth() + 1).toString().padStart(2, "0");
  const d = now.getUTCDate().toString().padStart(2, "0");
  const bytes = new Uint8Array(REFERENCE_SUFFIX_LENGTH);
  crypto.getRandomValues(bytes);
  let suffix = "";
  for (const b of bytes) suffix += REFERENCE_ALPHABET[b % REFERENCE_ALPHABET.length];
  return `CC-${y}${m}${d}-${suffix}`;
}

export const BRIEFING_REFERENCE_RE = /^CC-[0-9]{8}-[A-Z0-9]{4}$/;

const CREATE_TABLE = `create table if not exists briefing_enquiries (
  id text primary key,
  created_at timestamptz not null default now(),
  name text not null,
  institution text not null,
  role text not null default '',
  email text not null,
  corridor text not null default '',
  brief text not null default '',
  reference text not null default '',
  delivered boolean not null default false
)`;

// Older databases already have the reference column from the create statement.
// Keep this idempotent so both fresh and existing tables accept the column.
const ADD_REFERENCE_COLUMN =
  "alter table briefing_enquiries add column if not exists reference text not null default ''";

// Unique only for server generated references, so older placeholder values
// such as CC-unreferenced can repeat without blocking the index.
const UNIQUE_REFERENCE_INDEX = `create unique index if not exists briefing_enquiries_reference_uidx
  on briefing_enquiries (reference)
  where reference ~ '^CC-[0-9]{8}-[A-Z0-9]{4}$'`;

function isUniqueViolation(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = "code" in err ? String((err as { code?: unknown }).code ?? "") : "";
  const message = err instanceof Error ? err.message : String(err);
  return code === "23505" || /duplicate key|unique constraint/i.test(message);
}

/**
 * Save a briefing request before email delivery is attempted.
 *
 * Neon (DATABASE_URL set) is durable. The PGLite fallback is in memory and is
 * lost when the server instance stops, so it is not treated as durable storage.
 */
export async function persistBriefing(
  record: BriefingRecord,
  sqlClient?: Sql,
  options?: { durable?: boolean },
): Promise<PersistResult> {
  let durable = false;
  try {
    const db = sqlClient ? null : await import("./db.ts");
    durable = options?.durable ?? (db ? db.dbSource === "neon" : false);
    const sql = sqlClient ?? (await db!.getSql());
    await sql.query(CREATE_TABLE);
    await sql.query(ADD_REFERENCE_COLUMN);
    await sql.query(UNIQUE_REFERENCE_INDEX);

    let reference = BRIEFING_REFERENCE_RE.test(record.reference)
      ? record.reference
      : newBriefingReference();

    for (let attempt = 0; attempt < MAX_REFERENCE_ATTEMPTS; attempt += 1) {
      try {
        await sql.query(
          `insert into briefing_enquiries
            (id, name, institution, role, email, corridor, brief, reference)
           values ($1, $2, $3, $4, $5, $6, $7, $8)
           on conflict (id) do nothing`,
          [
            record.id,
            record.name,
            record.institution,
            record.role,
            record.email,
            record.corridor,
            record.brief,
            reference,
          ],
        );
        const rows = await sql.query<{ reference: string }>(
          "select reference from briefing_enquiries where id = $1",
          [record.id],
        );
        const storedReference = rows[0]?.reference;
        return {
          stored: true,
          durable,
          reference:
            storedReference && BRIEFING_REFERENCE_RE.test(storedReference)
              ? storedReference
              : reference,
        };
      } catch (err) {
        if (!isUniqueViolation(err) || attempt === MAX_REFERENCE_ATTEMPTS - 1) throw err;
        reference = newBriefingReference();
      }
    }
    return { stored: false, durable: false, reason: "could not allocate a unique reference" };
  } catch (err) {
    return {
      stored: false,
      durable: false,
      reason: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function markBriefingDelivered(id: string): Promise<void> {
  try {
    const db = await import("./db.ts");
    const sql = await db.getSql();
    await sql.query("update briefing_enquiries set delivered = true where id = $1", [id]);
  } catch {
    /* delivery already succeeded; a status update failure must not change the response */
  }
}
