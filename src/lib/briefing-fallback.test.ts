import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  FALLBACK_FAILURE_MESSAGE,
  FORM_SUBMIT_FALLBACK_TO,
  briefingMailto,
} from "./briefing-fallback.ts";

describe("browser failure path", () => {
  it("names mfolson@cushpayments.com", () => {
    assert.equal(FORM_SUBMIT_FALLBACK_TO, "mfolson@cushpayments.com");
    assert.match(FALLBACK_FAILURE_MESSAGE, /mfolson@cushpayments\.com/);
    assert.doesNotMatch(FALLBACK_FAILURE_MESSAGE, /matthew@cush-core\.com/);
  });

  it("builds a mailto link to mfolson@cushpayments.com with the form contents", () => {
    const href = briefingMailto({
      name: "Ada Example",
      institution: "Example Bank",
      role: "Chief Information Officer",
      email: "ada@bank.example",
      corridor: "UK",
      brief: "Ledger review",
    });
    assert.equal(href.startsWith("mailto:mfolson@cushpayments.com?"), true);
    assert.match(href, /Ada%20Example/);
    assert.match(href, /Example%20Bank/);
    assert.doesNotMatch(href, /formsubmit\.co/);
  });
});
