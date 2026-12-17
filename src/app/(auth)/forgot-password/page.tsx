import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Request a 6-digit recovery code to reset your password.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
