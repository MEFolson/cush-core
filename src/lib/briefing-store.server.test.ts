import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import type { Sql } from "./db.ts";
import {
  BRIEFING_REFERENCE_ALPHABET,
  BRIEFING_REFERENCE_RE,
  newBriefingReference,
  persistBriefing,
} from "./briefing-store.server.ts";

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
  it("formats CC- followed by 8 characters and carries no date", () => {
    for (let i = 0; i < 200; i += 1) {
      const ref = newBriefingReference();
      assert.match(ref, BRIEFING_REFERENCE_RE);
      assert.equal(ref.length, 11);
      assert.equal(ref.indexOf("-", 3), -1);
      assert.doesNotMatch(ref, /^CC-[0-9]{8}-/);
    }
    assert.equal(BRIEFING_REFERENCE_RE.test("CC-20261231-7K4Q"), false);
    assert.equal(BRIEFING_REFERENCE_RE.test("CC-unreferenced"), false);
  });

  it("uses only the unambiguous alphabet, with no 0, O, 1, I or L", () => {
    assert.equal(BRIEFING_REFERENCE_ALPHABET, "ABCDEFGHJKMNPQRSTUVWXYZ23456789");
    assert.equal(BRIEFING_REFERENCE_ALPHABET.length, 31);
    for (const banned of ["0", "O", "1", "I", "L"]) {
      assert.equal(BRIEFING_REFERENCE_ALPHABET.includes(banned), false);
      assert.equal(BRIEFING_REFERENCE_RE.test(`CC-7K4Q9XM${banned}`), false);
    }
    const seen = new Set<string>();
    for (let i = 0; i < 500; i += 1) {
      for (const ch of newBriefingReference().slice(3)) {
        assert.equal(BRIEFING_REFERENCE_ALPHABET.includes(ch), true);
        seen.add(ch);
      }
    }
    assert.equal(seen.size > 20, true);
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
      reference: "CC-7K4Q9XM2",
    };
    const first = await persistBriefing({ ...base, id: "dup-1" }, sql);
    assert.equal(first.stored, true);
    if (first.stored) assert.equal(first.reference, "CC-7K4Q9XM2");
    const second = await persistBriefing({ ...base, id: "dup-2" }, sql);
    assert.equal(second.stored, true);
    if (second.stored) {
      assert.match(second.reference, BRIEFING_REFERENCE_RE);
      assert.notEqual(second.reference, "CC-7K4Q9XM2");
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

  it("retries a collision even when the earlier dated unique index already exists", async () => {
    const pg = new PGlite();
    await pg.waitReady;
    const sql = asSql(pg);
    await sql.query(
      "create table briefing_enquiries (id text primary key, created_at timestamptz not null default now(), name text not null, institution text not null, role text not null default '', email text not null, corridor text not null default '', brief text not null default '', reference text not null default '', delivered boolean not null default false)",
    );
    await sql.query(
      "create unique index if not exists briefing_enquiries_reference_uidx on briefing_enquiries (reference) where reference ~ '^CC-[0-9]{8}-[A-Z0-9]{4}$'",
    );
    await sql.query(
      "insert into briefing_enquiries (id, name, institution, email, reference) values ('dated-1','A','Bank','a@bank.example','CC-20261231-A3TH'), ('dated-2','B','Bank','b@bank.example','CC-20261230-7K4Q'), ('old-1','C','Bank','c@bank.example','CC-unreferenced'), ('old-2','D','Bank','d@bank.example','CC-unreferenced')",
    );
    const base = {
      name: "Ada Example",
      institution: "Example Bank",
      role: "",
      email: "ada@bank.example",
      corridor: "",
      brief: "",
      reference: "CC-7K4Q9XM2",
    };
    const first = await persistBriefing({ ...base, id: "new-a" }, sql);
    assert.equal(first.stored, true);
    if (first.stored) assert.equal(first.reference, "CC-7K4Q9XM2");
    const second = await persistBriefing({ ...base, id: "new-b" }, sql);
    assert.equal(second.stored, true);
    if (second.stored) {
      assert.match(second.reference, BRIEFING_REFERENCE_RE);
      assert.notEqual(second.reference, "CC-7K4Q9XM2");
    }
    const rows = await sql.query<{ id: string; reference: string }>(
      "select id, reference from briefing_enquiries order by id",
    );
    const byId = Object.fromEntries(rows.map((row) => [row.id, row.reference]));
    assert.equal(byId["dated-1"], "CC-20261231-A3TH");
    assert.equal(byId["dated-2"], "CC-20261230-7K4Q");
    assert.equal(byId["old-1"], "CC-unreferenced");
    assert.equal(byId["old-2"], "CC-unreferenced");
    assert.equal(byId["new-a"], "CC-7K4Q9XM2");
    assert.match(byId["new-b"] ?? "", BRIEFING_REFERENCE_RE);
    await pg.close();
  });

  it("returns an earlier CC-YYYYMMDD-XXXX reference already stored for the same request", async () => {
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
    };
    const created = await persistBriefing({ ...base, id: "same-1", reference: "" }, sql);
    assert.equal(created.stored, true);
    await sql.query("update briefing_enquiries set reference = 'CC-20261231-A3TH' where id = 'same-1'");
    const again = await persistBriefing({ ...base, id: "same-1", reference: "CC-7K4Q9XM2" }, sql);
    assert.equal(again.stored, true);
    if (again.stored) assert.equal(again.reference, "CC-20261231-A3TH");
    await pg.close();
  });
});
