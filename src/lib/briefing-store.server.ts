import { randomInt } from "node:crypto";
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

// Unambiguous uppercase letters and digits: no 0, O, 1, I or L.
export const BRIEFING_REFERENCE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const REFERENCE_LENGTH = 8;
const MAX_REFERENCE_ATTEMPTS = 8;

/**
 * Unguessable briefing reference, e.g. CC-7K4Q9XM2.
 * 8 characters drawn with crypto randomness (randomInt uses rejection sampling,
 * so there is no modulo bias). No date, counter, row id or time.
 */
export function newBriefingReference(): string {
  let body = "";
  for (let i = 0; i < REFERENCE_LENGTH; i += 1) {
    body += BRIEFING_REFERENCE_ALPHABET[randomInt(BRIEFING_REFERENCE_ALPHABET.length)];
  }
  return `CC-${body}`;
}

export const BRIEFING_REFERENCE_RE = /^CC-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{8}$/;

// Earlier references, CC-YYYYMMDD-XXXX, stay valid where a row is already stored.
const LEGACY_BRIEFING_REFERENCE_RE = /^CC-[0-9]{8}-[A-Z0-9]{4}$/;

function isStoredBriefingReference(value: string): boolean {
  return BRIEFING_REFERENCE_RE.test(value) || LEGACY_BRIEFING_REFERENCE_RE.test(value);
}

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
// This earlier index keeps CC-YYYYMMDD-XXXX references unique.
const UNIQUE_REFERENCE_INDEX = `create unique index if not exists briefing_enquiries_reference_uidx
  on briefing_enquiries (reference)
  where reference ~ '^CC-[0-9]{8}-[A-Z0-9]{4}$'`;

// The earlier index cannot be redefined in place (create ... if not exists keeps
// it as it is), so a second partial unique index covers the CC-XXXXXXXX format.
const UNIQUE_RANDOM_REFERENCE_INDEX = `create unique index if not exists briefing_enquiries_reference_random_uidx
  on briefing_enquiries (reference)
  where reference ~ '^CC-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{8}$'`;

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
    await sql.query(UNIQUE_RANDOM_REFERENCE_INDEX);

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
            storedReference && isStoredBriefingReference(storedReference)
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
