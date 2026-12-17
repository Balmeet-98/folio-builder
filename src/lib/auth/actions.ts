"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  emailOnlySchema,
  otpFlowTypeSchema,
  resetPasswordSchema,
  signInPasswordSchema,
  signUpSchema,
  verifyOtpSchema,
  type EmailOnlyInput,
  type OtpFlowType,
  type ResetPasswordInput,
  type SignInPasswordInput,
  type SignUpInput,
  type VerifyOtpInput,
} from "./schemas";

export interface AuthActionResult {
  success: boolean;
  error?: string;
  redirectTo?: string;
  message?: string;
  requiresVerification?: boolean;
  email?: string;
}

const MISSING_CONFIG_ERROR =
  "Supabase keys are not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to your .env.local file.";

async function getOrigin(): Promise<string> {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto =
    h.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

function normalizeSupabaseError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) {
    return "Incorrect email or password. Double-check your credentials or sign in with a one-time code.";
  }
  if (lower.includes("token has expired or is invalid") || lower.includes("otp_expired")) {
    return "That 6-digit code is invalid or has expired. Request a fresh code below.";
  }
  if (
    lower.includes("for security purposes, you can only request this") ||
    lower.includes("rate limit") ||
    lower.includes("over_email_send_rate_limit")
  ) {
    return "Too many code requests in a short window. Please wait a minute before trying again.";
  }
  if (lower.includes("user already registered")) {
    return "An account with this email already exists. Sign in instead or reset your password.";
  }
  if (lower.includes("new password should be different")) {
    return "Choose a new password that differs from your previous password.";
  }
  if (lower.includes("signups not allowed for otp")) {
    return "No account found for this email address. Claim your page first on the sign-up screen.";
  }
  return message;
}

function sanitizeNextPath(rawNext?: string | null): string {
  if (!rawNext || !rawNext.startsWith("/") || rawNext.startsWith("//")) {
    return "/dashboard";
  }
  return rawNext;
}

export async function signUpAction(
  values: SignUpInput
): Promise<AuthActionResult> {
  const parsed = signUpSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Check your form details.",
    };
  }

  if (!isSupabaseConfigured()) {
    return { success: false, error: MISSING_CONFIG_ERROR };
  }

  const { fullName, preferredSlug, email, password } = parsed.data;
  const origin = await getOrigin();
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
      data: {
        full_name: fullName,
        preferred_slug: preferredSlug,
      },
    },
  });

  if (error) {
    return {
      success: false,
      error: normalizeSupabaseError(error.message),
    };
  }

  // Supabase obfuscates existing confirmed emails by returning an empty identities array
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    return {
      success: false,
      error:
        "An account with this email already exists. Sign in or reset your password.",
    };
  }

  // If email confirmation is disabled in Supabase, session is already active
  if (data.session) {
    revalidatePath("/", "layout");
    return {
      success: true,
      redirectTo: "/dashboard",
    };
  }

  const params = new URLSearchParams({
    email,
    type: "signup",
  });

  return {
    success: true,
    requiresVerification: true,
    email,
    redirectTo: `/verify-otp?${params.toString()}`,
    message: "We sent a 6-digit verification code to your inbox.",
  };
}

export async function signInWithPasswordAction(
  values: SignInPasswordInput,
  nextPath?: string | null
): Promise<AuthActionResult> {
  const parsed = signInPasswordSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Check your email and password.",
    };
  }

  if (!isSupabaseConfigured()) {
    return { success: false, error: MISSING_CONFIG_ERROR };
  }

  const { email, password } = parsed.data;
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    if (error.message.toLowerCase().includes("email not confirmed")) {
      // Trigger a fresh signup OTP automatically so user can complete verification right away
      await supabase.auth.resend({
        type: "signup",
        email,
      });

      const params = new URLSearchParams({
        email,
        type: "signup",
      });
      const safeNext = sanitizeNextPath(nextPath);
      if (safeNext !== "/dashboard") {
        params.set("next", safeNext);
      }

      return {
        success: false,
        requiresVerification: true,
        email,
        redirectTo: `/verify-otp?${params.toString()}`,
        error:
          "Your email is not verified yet. We sent a fresh 6-digit verification code to your inbox.",
      };
    }

    return {
      success: false,
      error: normalizeSupabaseError(error.message),
    };
  }

  revalidatePath("/", "layout");
  return {
    success: true,
    redirectTo: sanitizeNextPath(nextPath),
  };
}

export async function sendLoginOtpAction(
  values: EmailOnlyInput,
  nextPath?: string | null
): Promise<AuthActionResult> {
  const parsed = emailOnlySchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Enter a valid email address.",
    };
  }

  if (!isSupabaseConfigured()) {
    return { success: false, error: MISSING_CONFIG_ERROR };
  }

  const { email } = parsed.data;
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      shouldCreateUser: false,
    },
  });

  if (error) {
    return {
      success: false,
      error: normalizeSupabaseError(error.message),
    };
  }

  const params = new URLSearchParams({
    email,
    type: "email",
  });
  const safeNext = sanitizeNextPath(nextPath);
  if (safeNext !== "/dashboard") {
    params.set("next", safeNext);
  }

  return {
    success: true,
    email,
    redirectTo: `/verify-otp?${params.toString()}`,
    message: "A 6-digit sign-in code is on its way to your email.",
  };
}

export async function sendPasswordResetOtpAction(
  values: EmailOnlyInput
): Promise<AuthActionResult> {
  const parsed = emailOnlySchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Enter a valid email address.",
    };
  }

  if (!isSupabaseConfigured()) {
    return { success: false, error: MISSING_CONFIG_ERROR };
  }

  const { email } = parsed.data;
  const origin = await getOrigin();
  const supabase = await createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/callback?next=/reset-password`,
  });

  if (error) {
    return {
      success: false,
      error: normalizeSupabaseError(error.message),
    };
  }

  const params = new URLSearchParams({
    email,
    type: "recovery",
  });

  return {
    success: true,
    email,
    redirectTo: `/verify-otp?${params.toString()}`,
    message:
      "If an account exists for that email, a 6-digit recovery code has been sent.",
  };
}

export async function verifyOtpAction(
  values: VerifyOtpInput,
  nextPath?: string | null
): Promise<AuthActionResult> {
  const parsed = verifyOtpSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      error:
        parsed.error.issues[0]?.message ??
        "Enter the 6-digit verification code.",
    };
  }

  if (!isSupabaseConfigured()) {
    return { success: false, error: MISSING_CONFIG_ERROR };
  }

  const { email, token, type } = parsed.data;
  const supabase = await createClient();

  const { error } = await supabase.auth.verifyOtp({
    email,
    token,
    type,
  });

  if (error) {
    // Fallback for projects where signInWithOtp generated a magiclink-typed OTP token
    if (type === "email") {
      const fallback = await supabase.auth.verifyOtp({
        email,
        token,
        type: "magiclink",
      });
      if (!fallback.error) {
        revalidatePath("/", "layout");
        return {
          success: true,
          redirectTo: sanitizeNextPath(nextPath),
        };
      }
    }

    return {
      success: false,
      error: normalizeSupabaseError(error.message),
    };
  }

  revalidatePath("/", "layout");

  if (type === "recovery") {
    return {
      success: true,
      redirectTo: "/reset-password",
    };
  }

  return {
    success: true,
    redirectTo: sanitizeNextPath(nextPath),
  };
}

export async function resendOtpAction(payload: {
  email: string;
  type: OtpFlowType;
}): Promise<AuthActionResult> {
  const emailParsed = emailOnlySchema.safeParse({ email: payload.email });
  const typeParsed = otpFlowTypeSchema.safeParse(payload.type);

  if (!emailParsed.success || !typeParsed.success) {
    return {
      success: false,
      error: "Valid email and verification flow are required to resend a code.",
    };
  }

  if (!isSupabaseConfigured()) {
    return { success: false, error: MISSING_CONFIG_ERROR };
  }

  const email = emailParsed.data.email;
  const type = typeParsed.data;
  const origin = await getOrigin();
  const supabase = await createClient();

  if (type === "signup") {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email,
      options: {
        emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
      },
    });
    if (error) {
      return { success: false, error: normalizeSupabaseError(error.message) };
    }
  } else if (type === "email") {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false,
      },
    });
    if (error) {
      return { success: false, error: normalizeSupabaseError(error.message) };
    }
  } else {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${origin}/auth/callback?next=/reset-password`,
    });
    if (error) {
      return { success: false, error: normalizeSupabaseError(error.message) };
    }
  }

  return {
    success: true,
    message: `Sent a new 6-digit code to ${email}.`,
  };
}

export async function updatePasswordAction(
  values: ResetPasswordInput
): Promise<AuthActionResult> {
  const parsed = resetPasswordSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Check your new password.",
    };
  }

  if (!isSupabaseConfigured()) {
    return { success: false, error: MISSING_CONFIG_ERROR };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      success: false,
      error:
        "Your recovery session expired. Request a new 6-digit reset code to set your password.",
      redirectTo: "/forgot-password",
    };
  }

  const { error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  });

  if (error) {
    return {
      success: false,
      error: normalizeSupabaseError(error.message),
    };
  }

  revalidatePath("/", "layout");
  return {
    success: true,
    redirectTo: "/dashboard?password_updated=1",
    message: "Your password has been updated.",
  };
}

export async function signOutAction(): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  revalidatePath("/", "layout");
  redirect("/login");
}
