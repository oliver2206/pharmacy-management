const unconfirmedEmailMessage =
  "Confirm your email using the link in your inbox before signing in. You can request another link below.";
const emailSendRateLimitMessage =
  "Supabase has temporarily limited confirmation emails. Wait before trying again; custom SMTP may be needed for higher email limits.";

export function getSignInFailure(code?: string) {
  if (code === "email_not_confirmed") {
    return { error: unconfirmedEmailMessage, showResendConfirmation: true };
  }
  return { error: "Unable to sign in with those details. Check your email and password." };
}

export function getEmailSendFailure(code?: string, status?: number): string {
  return getEmailSendRateLimit(code, status) ??
    "We couldn't send a confirmation email. Please try again later.";
}

export function getEmailSendRateLimit(code?: string, status?: number): string | undefined {
  return code === "over_email_send_rate_limit" || status === 429
    ? emailSendRateLimitMessage
    : undefined;
}

export const resendConfirmationNotice =
  "If this address has an account awaiting confirmation, a new link has been sent. Check your inbox and spam folder.";
