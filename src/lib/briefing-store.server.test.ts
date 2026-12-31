import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { persistBriefing } from "./briefing-store.server.ts";
import type { Sql } from "./db.ts";

function asSql(pg: PGlite): Sql {
  const sql = (async () => {
    throw new Error("tagged template not used in this test");
  }) as unknown as Sql;
  sql.query = async <T>(text: string, params?: unknown[]) => {
    const result = await pg.query<T>(text, params ?? []);
    return result.rows;
  };
  return sql;
}

describe("persistBriefing", () => {
  it("stores a briefing request", async () => {
    const pg = new PGlite();
    await pg.waitReady;
    const sql = asSql(pg);
    const id = "test-request-1";
    const result = await persistBriefing(
      {
        id,
        name: "Ada Example",
        institution: "Example Bank",
        role: "Chief Information Officer",
        email: "ada@bank.example",
        corridor: "UK",
        brief: "Ledger review",
        reference: "CC-test",
      },
      sql,
    );
    assert.equal(result.stored, true);
    const rows = await sql.query<{ id: string; email: string }>(
      "select id, email from briefing_enquiries where id = $1",
      [id],
    );
    assert.equal(rows.length, 1);
    assert.equal(rows[0]?.email, "ada@bank.example");
    await pg.close();
  });
});
