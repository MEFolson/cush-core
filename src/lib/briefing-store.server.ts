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
  | { stored: true; durable: boolean }
  | { stored: false; durable: false; reason: string };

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
        record.reference,
      ],
    );
    return { stored: true, durable };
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
