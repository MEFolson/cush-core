import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  FALLBACK_FAILURE_MESSAGE,
  FORM_SUBMIT_ENDPOINT,
  FORM_SUBMIT_FALLBACK_TO,
  formSubmitAccepted,
} from "./briefing-fallback.ts";

describe("browser FormSubmit fallback", () => {
  it("sends the fallback to mfolson@cushpayments.com", () => {
    assert.equal(FORM_SUBMIT_FALLBACK_TO, "mfolson@cushpayments.com");
    assert.equal(FORM_SUBMIT_ENDPOINT, "https://formsubmit.co/ajax/mfolson@cushpayments.com");
  });

  it("treats HTTP 200 with success true as delivered", () => {
    assert.equal(formSubmitAccepted(true, { success: true }), true);
    assert.equal(formSubmitAccepted(true, { success: "true" }), true);
  });

  it("treats HTTP 200 with success false as not delivered", () => {
    assert.equal(formSubmitAccepted(true, { success: false }), false);
    assert.equal(formSubmitAccepted(true, { success: "false" }), false);
    assert.equal(formSubmitAccepted(true, {}), false);
    assert.equal(formSubmitAccepted(true, null), false);
  });

  it("treats a non success HTTP status as not delivered even if success is true", () => {
    assert.equal(formSubmitAccepted(false, { success: true }), false);
  });

  it("names mfolson@cushpayments.com when the fallback fails", () => {
    assert.match(FALLBACK_FAILURE_MESSAGE, /mfolson@cushpayments\.com/);
    assert.doesNotMatch(FALLBACK_FAILURE_MESSAGE, /matthew@cush-core\.com/);
  });
});
