"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getEmailSendFailure, getEmailSendRateLimit, getSignInFailure, resendConfirmationNotice } from "@/lib/auth-feedback";
import { validateEmail, validateSignIn, validateSignUp, type AuthFormState } from "@/lib/auth-validation";
import { getSiteUrl } from "@/lib/supabase/config";

export async function signIn(
  _previousState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const validation = validateSignIn(formData.get("email"), formData.get("password"));
  if (!validation.success) {
    return { error: validation.error, fieldErrors: validation.fieldErrors };
  }

  let authErrorCode: string | undefined;
  let hasAuthError = false;
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword(validation.data);
    if (error) {
      hasAuthError = true;
      authErrorCode = error.code;
    }
  } catch {
    return { error: "The authentication service is unavailable. Please try again shortly." };
  }

  if (hasAuthError) {
    return getSignInFailure(authErrorCode);
  }

  redirect("/");
}

export async function signUp(
  _previousState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const validation = validateSignUp(
    formData.get("fullName"),
    formData.get("email"),
    formData.get("password"),
  );
  if (!validation.success) {
    return { error: validation.error, fieldErrors: validation.fieldErrors };
  }

  let siteUrl: URL;
  try {
    siteUrl = getSiteUrl();
  } catch {
    return { error: "Account registration needs a valid HTTP(S) SITE_URL." };
  }

  let result;
  try {
    const supabase = await createClient();
    result = await supabase.auth.signUp({
      email: validation.data.email,
      password: validation.data.password,
      options: {
        data: { full_name: validation.data.fullName },
        emailRedirectTo: new URL("/auth/callback", siteUrl).toString(),
      },
    });
  } catch {
    return { error: "The authentication service is unavailable. Please try again shortly." };
  }

  if (result.error) {
    const rateLimitMessage = getEmailSendRateLimit(result.error.code, result.error.status);
    if (rateLimitMessage) {
      return { error: rateLimitMessage };
    }
    return { error: "Unable to create an account with those details. Try signing in instead." };
  }

  if (result.data.session) {
    redirect("/");
  }

  return {
    notice: "Account created. Check your email to confirm your address before signing in.",
  };
}

export async function resendConfirmation(
  _previousState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const validation = validateEmail(formData.get("email"));
  if (!validation.success) {
    return { error: validation.error, fieldErrors: validation.fieldErrors };
  }

  let siteUrl: URL;
  try {
    siteUrl = getSiteUrl();
  } catch {
    return { error: "Confirmation emails need a valid HTTP(S) SITE_URL." };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: validation.data.email,
      options: { emailRedirectTo: new URL("/auth/callback", siteUrl).toString() },
    });
    if (error) {
      return { error: getEmailSendFailure(error.code, error.status) };
    }
  } catch {
    return { error: "The authentication service is unavailable. Please try again shortly." };
  }

  return { notice: resendConfirmationNotice };
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error("Unable to sign out. Please try again.");
  }
  redirect("/login");
}
