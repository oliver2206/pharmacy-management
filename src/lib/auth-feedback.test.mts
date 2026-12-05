import assert from "node:assert/strict";
import test from "node:test";
import {
  getEmailSendFailure,
  getSignInFailure,
  resendConfirmationNotice,
} from "./auth-feedback.ts";

test("unconfirmed sign-in explains verification and offers resend", () => {
  assert.deepEqual(getSignInFailure("email_not_confirmed"), {
    error: "Confirm your email using the link in your inbox before signing in. You can request another link below.",
    showResendConfirmation: true,
  });
});

test("other sign-in errors stay generic", () => {
  assert.deepEqual(getSignInFailure("invalid_credentials"), {
    error: "Unable to sign in with those details. Check your email and password.",
  });
});

test("confirmation resend reports email rate limits clearly", () => {
  assert.match(getEmailSendFailure("over_email_send_rate_limit"), /temporarily limited/i);
  assert.match(getEmailSendFailure(undefined, 429), /Wait before trying again/i);
});

test("successful resend response avoids account enumeration", () => {
  assert.match(resendConfirmationNotice, /If this address has an account awaiting confirmation/i);
});
