import assert from "node:assert/strict";
import test from "node:test";
import { validateEmail, validateSignIn, validateSignUp } from "./auth-validation.ts";

test("sign-in normalizes email but preserves the password", () => {
  assert.deepEqual(validateSignIn("  STAFF@EXAMPLE.COM ", " Password "), {
    success: true,
    data: { email: "staff@example.com", password: " Password " },
  });
});

test("sign-in rejects missing or malformed credentials", () => {
  const result = validateSignIn("not-an-email", "");

  assert.equal(result.success, false);
  if (!result.success) {
    assert.ok(result.fieldErrors.email);
    assert.ok(result.fieldErrors.password);
  }
});

test("confirmation resend validates and normalizes its email field", () => {
  assert.deepEqual(validateEmail(" STAFF@EXAMPLE.COM "), {
    success: true,
    data: { email: "staff@example.com" },
  });
  assert.equal(validateEmail("not-an-email").success, false);
});

test("sign-up enforces name and password requirements", () => {
  const result = validateSignUp("A", "staff@example.com", "short");

  assert.equal(result.success, false);
  if (!result.success) {
    assert.ok(result.fieldErrors.fullName);
    assert.ok(result.fieldErrors.password);
  }
});

test("sign-up trims the name and normalizes email", () => {
  assert.deepEqual(validateSignUp("  Alex Morgan ", " ALEX@EXAMPLE.COM ", "secure-pass"), {
    success: true,
    data: { fullName: "Alex Morgan", email: "alex@example.com", password: "secure-pass" },
  });
});
