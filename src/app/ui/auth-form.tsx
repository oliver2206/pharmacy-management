"use client";

import Link from "next/link";
import { useActionState } from "react";
import { resendConfirmation, signIn, signUp } from "@/app/actions/auth";
import type { AuthFormState } from "@/lib/auth-validation";

type AuthFormProps = {
  mode: "login" | "signup";
  initialNotice?: string;
};

export default function AuthForm({ mode, initialNotice }: AuthFormProps) {
  const isSignup = mode === "signup";
  const initialState: AuthFormState = initialNotice
    ? { notice: initialNotice, showResendConfirmation: true }
    : undefined;
  const [state, formAction, pending] = useActionState(
    isSignup ? signUp : signIn,
    initialState,
  );
  const [resendState, resendAction, resendPending] = useActionState(resendConfirmation, undefined);

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <Link className="auth-brand" href="/" aria-label="MediCore home">
          <span className="brand-mark" aria-hidden="true"><span /><span /></span>
          <span>MediCore</span>
        </Link>
        <p className="auth-kicker">Pharmacy operations</p>
        <h1 id="auth-title">{isSignup ? "Create your account" : "Welcome back"}</h1>
        <p className="auth-description">
          {isSignup
            ? "Set up an account to securely access your pharmacy workspace."
            : "Sign in to continue to your pharmacy workspace."}
        </p>

        {state?.error && <p className="auth-message auth-message-error" role="alert">{state.error}</p>}
        {state?.notice && <p className="auth-message auth-message-success" role="status">{state.notice}</p>}

        <form action={formAction} className="auth-form">
          {isSignup && (
            <label htmlFor="fullName">
              Full name
              <input
                autoComplete="name"
                id="fullName"
                maxLength={100}
                minLength={2}
                name="fullName"
                placeholder="Your name"
                required
                type="text"
              />
              {state?.fieldErrors?.fullName && (
                <small className="field-error">{state.fieldErrors.fullName}</small>
              )}
            </label>
          )}
          <label htmlFor="email">
            Email address
            <input
              autoComplete="email"
              id="email"
              name="email"
              placeholder="you@pharmacy.com"
              required
              type="email"
            />
            {state?.fieldErrors?.email && (
              <small className="field-error">{state.fieldErrors.email}</small>
            )}
          </label>
          <label htmlFor="password">
            Password
            <input
              autoComplete={isSignup ? "new-password" : "current-password"}
              id="password"
              minLength={isSignup ? 8 : undefined}
              name="password"
              placeholder={isSignup ? "At least 8 characters" : "Enter your password"}
              required
              type="password"
            />
            {state?.fieldErrors?.password && (
              <small className="field-error">{state.fieldErrors.password}</small>
            )}
          </label>
          <button className="auth-submit" disabled={pending} type="submit">
            {pending ? "Please wait..." : isSignup ? "Create account" : "Sign in"}
          </button>
        </form>

        {!isSignup && state?.showResendConfirmation && (
          <section className="resend-confirmation" aria-labelledby="resend-confirmation-title">
            <h2 id="resend-confirmation-title">Need a new confirmation email?</h2>
            <p>Enter the address you used to sign up. Sign-in will work after you open the confirmation link.</p>
            {resendState?.error && (
              <p className="auth-message auth-message-error" role="alert">{resendState.error}</p>
            )}
            {resendState?.notice && (
              <p className="auth-message auth-message-success" role="status">{resendState.notice}</p>
            )}
            <form action={resendAction} className="auth-form">
              <label htmlFor="confirmationEmail">
                Email address
                <input
                  autoComplete="email"
                  id="confirmationEmail"
                  name="email"
                  placeholder="you@pharmacy.com"
                  required
                  type="email"
                />
                {resendState?.fieldErrors?.email && (
                  <small className="field-error">{resendState.fieldErrors.email}</small>
                )}
              </label>
              <button className="auth-submit" disabled={resendPending} type="submit">
                {resendPending ? "Please wait..." : "Resend confirmation"}
              </button>
            </form>
          </section>
        )}

        <p className="auth-switch">
          {isSignup ? "Already have an account?" : "New to MediCore?"}{" "}
          <Link href={isSignup ? "/login" : "/signup"}>
            {isSignup ? "Sign in" : "Create an account"}
          </Link>
        </p>
      </section>
    </main>
  );
}
