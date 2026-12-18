import { z } from "zod";
import { RESERVED_SLUGS } from "@/lib/pages/schema";

export const passwordRule = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(72, "Password must be 72 characters or fewer")
  .regex(/[A-Za-z]/, "Include at least one letter")
  .regex(/[0-9]/, "Include at least one number");

export const slugRule = z
  .string()
  .trim()
  .toLowerCase()
  .min(2, "Handle must be at least 2 characters")
  .max(36, "Handle must be 36 characters or fewer")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Use lowercase letters, numbers, and single hyphens only"
  )
  .refine(
    (val) => !(RESERVED_SLUGS as readonly string[]).includes(val),
    "This page handle is reserved"
  );

export const signUpSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Enter your name or studio name")
      .max(80, "Name is too long"),
    preferredSlug: slugRule,
    email: z.string().trim().email("Enter a valid email address"),
    password: passwordRule,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const signInPasswordSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

export const emailOnlySchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
});

export const otpFlowTypeSchema = z.enum(["signup", "recovery"]);

export const verifyOtpSchema = z.object({
  email: z.string().trim().email("Missing valid email address"),
  token: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter the 6-digit verification code"),
  type: otpFlowTypeSchema,
});

export const resetPasswordSchema = z
  .object({
    password: passwordRule,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInPasswordInput = z.infer<typeof signInPasswordSchema>;
export type EmailOnlyInput = z.infer<typeof emailOnlySchema>;
export type OtpFlowType = z.infer<typeof otpFlowTypeSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
