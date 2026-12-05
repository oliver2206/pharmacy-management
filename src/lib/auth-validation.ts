export type AuthFormState = {
  error?: string;
  notice?: string;
  showResendConfirmation?: boolean;
  fieldErrors?: Partial<Record<"fullName" | "email" | "password", string>>;
} | undefined;

type SignInData = { email: string; password: string };
type SignUpData = SignInData & { fullName: string };
type FieldErrors = Partial<Record<"fullName" | "email" | "password", string>>;

type ValidationResult<T> =
  | { success: true; data: T }
  | {
      success: false;
      error: string;
      fieldErrors: FieldErrors;
    };

function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

export function validateSignIn(emailValue: unknown, passwordValue: unknown): ValidationResult<SignInData> {
  const email = normalizeEmail(emailValue);
  const password = typeof passwordValue === "string" ? passwordValue : "";
  const fieldErrors: FieldErrors = {};

  if (!email) fieldErrors.email = "Enter a valid email address.";
  if (!password) fieldErrors.password = "Enter your password.";

  if (!email || !password) {
    return { success: false, error: "Please correct the highlighted fields.", fieldErrors };
  }

  return { success: true, data: { email, password } };
}

export function validateEmail(emailValue: unknown): ValidationResult<{ email: string }> {
  const email = normalizeEmail(emailValue);
  if (!email) {
    return {
      success: false,
      error: "Please enter a valid email address.",
      fieldErrors: { email: "Enter a valid email address." },
    };
  }
  return { success: true, data: { email } };
}

export function validateSignUp(
  fullNameValue: unknown,
  emailValue: unknown,
  passwordValue: unknown,
): ValidationResult<SignUpData> {
  const fullName = typeof fullNameValue === "string" ? fullNameValue.trim() : "";
  const email = normalizeEmail(emailValue);
  const password = typeof passwordValue === "string" ? passwordValue : "";
  const fieldErrors: FieldErrors = {};

  if (fullName.length < 2 || fullName.length > 100) {
    fieldErrors.fullName = "Enter a name between 2 and 100 characters.";
  }
  if (!email) fieldErrors.email = "Enter a valid email address.";
  if (password.length < 8) fieldErrors.password = "Use a password with at least 8 characters.";

  if (!email || fullName.length < 2 || fullName.length > 100 || password.length < 8) {
    return { success: false, error: "Please correct the highlighted fields.", fieldErrors };
  }

  return { success: true, data: { fullName, email, password } };
}
