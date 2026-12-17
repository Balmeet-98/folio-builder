import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Check, Globe, Layers, LogOut, ShieldCheck } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { signOutAction } from "@/lib/auth/actions";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Workspace",
  description: "Manage your FolioPage sections and business details.",
};

export default async function DashboardPage() {
  if (!isSupabaseConfigured()) {
    redirect("/login");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const fullName =
    (user.user_metadata?.full_name as string | undefined) || "Your Studio";
  const preferredSlug =
    (user.user_metadata?.preferred_slug as string | undefined) || "your-studio";

  return (
    <div className="min-h-screen bg-[#f9faf7] text-[#1a2023] flex flex-col">
      <header className="border-b border-[#dde3e4] bg-[#fefefb]/90 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <BrandLogo />
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-[6px] border border-[#dde3e4] bg-[#eff4f5] px-2.5 py-1 text-xs text-[#1a2023]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#315a41] stroke-[1.8]" />
              {user.email}
            </span>
            <form action={signOutAction}>
              <Button
                type="submit"
                variant="outline"
                size="sm"
                className="h-8.5 rounded-[8px] border-[#dde3e4] bg-[#fefefb] text-xs font-medium shadow-none"
              >
                <LogOut className="mr-1.5 h-3.5 w-3.5 stroke-[1.75]" />
                Sign out
              </Button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <div className="rounded-[16px] border border-[#dde3e4] bg-[#fefefb] p-6 sm:p-10 shadow-[0_16px_45px_-28px_rgba(26,32,35,0.12)]">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#dde3e4] pb-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#e7ef95] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#1a2023]">
                <Check className="h-3 w-3 stroke-[2.3]" />
                OTP verified · Handle reserved
              </span>
              <h1 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.045em] text-[#1a2023]">
                {fullName}
              </h1>
              <p className="mt-1 text-sm text-[#5d686d]">
                Authenticated as{" "}
                <span className="font-medium text-[#1a2023]">{user.email}</span>
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-[8px] border border-[#dde3e4] bg-[#eff4f5] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#1a2023]">
              <Globe className="h-4 w-4 text-[#5d686d] stroke-[1.75]" />
              <span>foliopage.co/{preferredSlug}</span>
            </div>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {[
              {
                step: "01",
                bg: "bg-[#e3f1fc] border-[#cde3f5]",
                title: "Toggle sections",
                detail:
                  "Enable Services, Portfolio, Process, Testimonials, FAQ, and Hours.",
              },
              {
                step: "02",
                bg: "bg-[#eef1ea] border-[#dce2d6]",
                title: "Pick section templates",
                detail:
                  "Choose crafted layouts per section without touching a visual editor.",
              },
              {
                step: "03",
                bg: "bg-[#f1f4d8] border-[#dfe5b5]",
                title: "Publish immediately",
                detail: `Your structured business page goes live at foliopage.co/${preferredSlug}.`,
              },
            ].map((item) => (
              <div
                key={item.step}
                className={`rounded-[14px] border p-5 ${item.bg}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-[#1a2023]">
                    {item.step} / STEP
                  </span>
                  <Layers className="h-4 w-4 text-[#5d686d] stroke-[1.75]" />
                </div>
                <h2 className="mt-3 text-lg font-medium tracking-[-0.03em] text-[#1a2023]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#465257]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-[#5d686d]">
            <span>
              Supabase authentication and 6-digit OTP verification are active.
            </span>
            <Link
              href="/reset-password"
              className="font-medium text-[#1a2023] underline decoration-[#dde3e4] underline-offset-4 hover:decoration-[#1a2023]"
            >
              Update account password
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
