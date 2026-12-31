import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import type { Sql } from "./db.ts";
import { BRIEFING_REFERENCE_RE, newBriefingReference, persistBriefing } from "./briefing-store.server.ts";

function asSql(pg: PGlite): Sql {
  const sql = (async () => {
    throw new Error("tagged template not used");
  }) as unknown as Sql;
  sql.query = async <T = Record<string, unknown>>(text: string, params: unknown[] = []) => {
    const result = await pg.query<T>(text, params);
    return result.rows;
  };
  return sql;
}

describe("persistBriefing", () => {
  it("stores a briefing request and reports durable false by default for injected client", async () => {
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
    assert.equal(result.durable, false);
    const rows = await sql.query<{ id: string; email: string }>(
      "select id, email from briefing_enquiries where id = $1",
      [id],
    );
    assert.equal(rows.length, 1);
    assert.equal(rows[0]?.email, "ada@bank.example");
    await pg.close();
  });

  it("reports durable true when marked durable", async () => {
    const pg = new PGlite();
    await pg.waitReady;
    const sql = asSql(pg);
    const result = await persistBriefing(
      {
        id: "test-request-2",
        name: "Ada Example",
        institution: "Example Bank",
        role: "Chief Information Officer",
        email: "ada@bank.example",
        corridor: "UK",
        brief: "Ledger review",
        reference: "CC-test",
      },
      sql,
      { durable: true },
    );
    assert.equal(result.stored, true);
    assert.equal(result.durable, true);
    await pg.close();
  });
});

describe("briefing reference", () => {
  it("formats CC-YYYYMMDD-XXXX with the UTC date and 4 uppercase alphanumerics", () => {
    const ref = newBriefingReference(new Date("2026-12-31T23:30:00Z"));
    assert.match(ref, BRIEFING_REFERENCE_RE);
    assert.equal(ref.slice(0, 12), "CC-20261231-");
    const nextDay = newBriefingReference(new Date("2027-01-01T00:10:00Z"));
    assert.equal(nextDay.slice(0, 12), "CC-20270101-");
  });

  it("stores a server generated reference and ignores the CC-unreferenced placeholder", async () => {
    const pg = new PGlite();
    await pg.waitReady;
    const sql = asSql(pg);
    const result = await persistBriefing(
      {
        id: "ref-request-1",
        name: "Ada Example",
        institution: "Example Bank",
        role: "Chief Information Officer",
        email: "ada@bank.example",
        corridor: "UK",
        brief: "Ledger review",
        reference: "CC-unreferenced",
      },
      sql,
      { durable: true },
    );
    assert.equal(result.stored, true);
    if (!result.stored) return;
    assert.match(result.reference, BRIEFING_REFERENCE_RE);
    assert.notEqual(result.reference, "CC-unreferenced");
    const rows = await sql.query<{ reference: string }>(
      "select reference from briefing_enquiries where id = $1",
      ["ref-request-1"],
    );
    assert.equal(rows[0]?.reference, result.reference);
    await pg.close();
  });

  it("gives saved requests different references", async () => {
    const pg = new PGlite();
    await pg.waitReady;
    const sql = asSql(pg);
    const refs: string[] = [];
    for (const id of ["ref-a", "ref-b", "ref-c"]) {
      const result = await persistBriefing(
        {
          id,
          name: "Ada Example",
          institution: "Example Bank",
          role: "",
          email: "ada@bank.example",
          corridor: "",
          brief: "",
          reference: "",
        },
        sql,
      );
      assert.equal(result.stored, true);
      if (result.stored) refs.push(result.reference);
    }
    assert.equal(new Set(refs).size, refs.length);
    await pg.close();
  });

  it("retries with a new reference when the chosen one is already stored", async () => {
    const pg = new PGlite();
    await pg.waitReady;
    const sql = asSql(pg);
    const base = {
      name: "Ada Example",
      institution: "Example Bank",
      role: "",
      email: "ada@bank.example",
      corridor: "",
      brief: "",
      reference: "CC-20261231-7K4Q",
    };
    const first = await persistBriefing({ ...base, id: "dup-1" }, sql);
    assert.equal(first.stored, true);
    if (first.stored) assert.equal(first.reference, "CC-20261231-7K4Q");
    const second = await persistBriefing({ ...base, id: "dup-2" }, sql);
    assert.equal(second.stored, true);
    if (second.stored) {
      assert.match(second.reference, BRIEFING_REFERENCE_RE);
      assert.notEqual(second.reference, "CC-20261231-7K4Q");
    }
    const rows = await sql.query<{ id: string; reference: string }>(
      "select id, reference from briefing_enquiries order by id",
    );
    assert.equal(rows.length, 2);
    assert.notEqual(rows[0]?.reference, rows[1]?.reference);
    await pg.close();
  });

  it("adds the reference column to an older table that lacks it", async () => {
    const pg = new PGlite();
    await pg.waitReady;
    const sql = asSql(pg);
    await sql.query(
      "create table briefing_enquiries (id text primary key, created_at timestamptz not null default now(), name text not null, institution text not null, role text not null default '', email text not null, corridor text not null default '', brief text not null default '', delivered boolean not null default false)",
    );
    const result = await persistBriefing(
      {
        id: "legacy-1",
        name: "Ada Example",
        institution: "Example Bank",
        role: "",
        email: "ada@bank.example",
        corridor: "",
        brief: "",
        reference: "",
      },
      sql,
    );
    assert.equal(result.stored, true);
    const rows = await sql.query<{ reference: string }>(
      "select reference from briefing_enquiries where id = $1",
      ["legacy-1"],
    );
    assert.match(rows[0]?.reference ?? "", BRIEFING_REFERENCE_RE);
    await pg.close();
  });

  it("still saves when older rows repeat the CC-unreferenced placeholder", async () => {
    const pg = new PGlite();
    await pg.waitReady;
    const sql = asSql(pg);
    await sql.query(
      "create table briefing_enquiries (id text primary key, created_at timestamptz not null default now(), name text not null, institution text not null, role text not null default '', email text not null, corridor text not null default '', brief text not null default '', reference text not null default '', delivered boolean not null default false)",
    );
    await sql.query(
      "insert into briefing_enquiries (id, name, institution, email, reference) values ('old-1','A','Bank','a@bank.example','CC-unreferenced'), ('old-2','B','Bank','b@bank.example','CC-unreferenced')",
    );
    const result = await persistBriefing(
      {
        id: "new-1",
        name: "Ada Example",
        institution: "Example Bank",
        role: "",
        email: "ada@bank.example",
        corridor: "",
        brief: "",
        reference: "",
      },
      sql,
    );
    assert.equal(result.stored, true);
    if (result.stored) assert.match(result.reference, BRIEFING_REFERENCE_RE);
    await pg.close();
  });
});
