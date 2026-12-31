import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_ENQUIRY_TO,
  deliverEnquiry,
  emailDomain,
  redactEmails,
  sendSubmitterConfirmation,
  submitterConfirmationEnabled,
  submitterConfirmationSubject,
  submitterConfirmationText,
} from "./enquiry-delivery.server.ts";

const ENV_KEYS = [
  "RESEND_API_KEY",
  "ENQUIRY_FROM",
  "ENQUIRY_TO",
  "ENQUIRY_SITE_ORIGIN",
  "ENQUIRY_CONFIRM_SUBMITTER",
] as const;

const saved: Record<string, string | undefined> = {};
const originalFetch = globalThis.fetch;

type Call = { url: string; body: Record<string, unknown> };

function enquiry() {
  return {
    form: "Cush Core briefing",
    subject: "Cush Core briefing",
    name: "Ada Example",
    email: "ada@bank.example",
    origin: "https://cush-core.com",
    fields: [["Full name", "Ada Example"]] as Array<[string, string]>,
  };
}

function mockFetch(
  handler: (url: string, body: Record<string, unknown>) => Response | Promise<Response>,
) {
  const calls: Call[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const body = init?.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : {};
    calls.push({ url, body });
    return handler(url, body);
  }) as typeof fetch;
  return calls;
}

beforeEach(() => {
  for (const key of ENV_KEYS) {
    saved[key] = process.env[key];
    delete process.env[key];
  }
});

afterEach(() => {
  for (const key of ENV_KEYS) {
    if (saved[key] === undefined) delete process.env[key];
    else process.env[key] = saved[key];
  }
  globalThis.fetch = originalFetch;
});

describe("deliverEnquiry", () => {
  it("returns unconfigured and does not call fetch when Resend is not configured", async () => {
    const calls = mockFetch(() => Response.json({ id: "msg_0" }));
    const result = await deliverEnquiry(enquiry());
    assert.equal(result.ok, false);
    assert.equal(result.transport, "unconfigured");
    assert.equal(calls.length, 0);
    assert.match(result.ok ? "" : result.reason, /Resend is not configured/);
    assert.equal(DEFAULT_ENQUIRY_TO, "mfolson@cushpayments.com");
  });

  it("delivers through Resend when the key and sender are set", async () => {
    process.env.RESEND_API_KEY = "re_test";
    process.env.ENQUIRY_FROM = "Cush Core <enquiries@cush-core.com>";
    const calls = mockFetch(() => Response.json({ id: "msg_1" }));
    const result = await deliverEnquiry(enquiry());
    assert.equal(result.ok, true);
    assert.equal(result.transport, "resend");
    assert.equal(calls[0]?.url, "https://api.resend.com/emails");
    assert.deepEqual(calls[0]?.body.to, ["mfolson@cushpayments.com"]);
  });
});

describe("submitter confirmation gating", () => {
  it("is off when Resend is not configured", () => {
    assert.equal(submitterConfirmationEnabled(), false);
  });

  it("is on by default when Resend is configured", () => {
    process.env.RESEND_API_KEY = "re_test";
    process.env.ENQUIRY_FROM = "Cush Core <enquiries@cush-core.com>";
    assert.equal(submitterConfirmationEnabled(), true);
  });

  it("is off when ENQUIRY_CONFIRM_SUBMITTER is false", () => {
    process.env.RESEND_API_KEY = "re_test";
    process.env.ENQUIRY_FROM = "Cush Core <enquiries@cush-core.com>";
    process.env.ENQUIRY_CONFIRM_SUBMITTER = "false";
    assert.equal(submitterConfirmationEnabled(), false);
  });

  it("does not send when confirmation is disabled", async () => {
    process.env.RESEND_API_KEY = "re_test";
    process.env.ENQUIRY_FROM = "Cush Core <enquiries@cush-core.com>";
    process.env.ENQUIRY_CONFIRM_SUBMITTER = "off";
    const calls = mockFetch(() => Response.json({ id: "msg_1" }));
    const result = await sendSubmitterConfirmation({
      name: "Ada Example",
      email: "ada@bank.example",
    });
    assert.equal(result.status, "skipped");
    assert.equal(calls.length, 0);
  });

  it("sends a plain confirmation with reply to mfolson@cushpayments.com", async () => {
    process.env.RESEND_API_KEY = "re_test";
    process.env.ENQUIRY_FROM = "Cush Core <enquiries@cush-core.com>";
    const calls = mockFetch(() => Response.json({ id: "msg_2" }));
    const result = await sendSubmitterConfirmation({
      name: "Ada Example",
      email: "ada@bank.example",
    });
    assert.equal(result.status, "sent");
    assert.equal(calls.length, 1);
    assert.deepEqual(calls[0]?.body.to, ["ada@bank.example"]);
    assert.equal(calls[0]?.body.reply_to, "mfolson@cushpayments.com");
    assert.equal(calls[0]?.body.from, "Cush Core <enquiries@cush-core.com>");
    const text = String(calls[0]?.body.text);
    assert.match(text, /We have received it/);
    assert.match(text, /a principal will reply/);
    assert.match(text, /cush-core\.com/);
    assert.doesNotMatch(text.replaceAll("cush-core.com", ""), /[\u2010-\u2015-]/);
  });

  it("reports a confirmation failure without throwing", async () => {
    process.env.RESEND_API_KEY = "re_test";
    process.env.ENQUIRY_FROM = "Cush Core <enquiries@cush-core.com>";
    mockFetch(() => new Response("nope", { status: 500 }));
    const result = await sendSubmitterConfirmation({
      name: "Ada Example",
      email: "ada@bank.example",
    });
    assert.equal(result.status, "failed");
  });

  it("keeps confirmation copy free of hyphens and extra links", () => {
    const text = submitterConfirmationText("Ada Example");
    assert.doesNotMatch(text.replaceAll("cush-core.com", ""), /[\u2010-\u2015-]/);
    assert.doesNotMatch(text, /https?:\/\//);
    assert.match(text, /cush-core\.com/);
  });
});

describe("log helpers", () => {
  it("returns only the email domain", () => {
    assert.equal(emailDomain("ada@bank.example"), "bank.example");
    assert.equal(emailDomain("not-an-email"), "unknown");
  });

  it("redacts email addresses in a reason", () => {
    assert.equal(redactEmails("failed for ada@bank.example"), "failed for [email]");
  });
});

describe("briefing reference in the confirmation email", () => {
  it("puts the reference in the confirmation subject and body", async () => {
    process.env.RESEND_API_KEY = "re_test";
    process.env.ENQUIRY_FROM = "Cush Core <enquiries@cush-core.com>";
    const calls = mockFetch(() => Response.json({ id: "msg_3" }));
    const result = await sendSubmitterConfirmation({
      name: "Ada Example",
      email: "ada@bank.example",
      reference: "CC-20261231-7K4Q",
    });
    assert.equal(result.status, "sent");
    assert.equal(calls[0]?.body.subject, "Your Cush Core briefing request CC-20261231-7K4Q");
    const text = String(calls[0]?.body.text);
    assert.match(text, /Reference: CC-20261231-7K4Q/);
    assert.doesNotMatch(text, /unreferenced/);
    assert.doesNotMatch(
      text.replaceAll("cush-core.com", "").replaceAll("CC-20261231-7K4Q", ""),
      /[\u2010-\u2015-]/,
    );
  });

  it("keeps the original subject when no reference is given", () => {
    assert.equal(submitterConfirmationSubject(), "Your Cush Core briefing request");
    assert.equal(
      submitterConfirmationSubject("CC-20261231-7K4Q"),
      "Your Cush Core briefing request CC-20261231-7K4Q",
    );
  });
});
