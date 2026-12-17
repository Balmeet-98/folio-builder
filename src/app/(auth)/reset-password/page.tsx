import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Set new password",
  description: "Set a new password for your FolioPage account.",
};

export default async function ResetPasswordPage() {
  let hasSession = false;
  let userEmail: string | undefined;

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      hasSession = true;
      userEmail = user.email;
    }
  }

  return <ResetPasswordForm hasSession={hasSession} userEmail={userEmail} />;
}
