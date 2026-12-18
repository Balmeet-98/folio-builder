import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { DashboardWorkspace } from "@/components/dashboard/dashboard-workspace";
import { getOrProvisionDashboardPage } from "@/lib/pages/queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Page Workspace",
  description:
    "Select sections, switch section layout designs, and publish your business page.",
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

  const { page, schemaReady } = await getOrProvisionDashboardPage(user);

  return (
    <DashboardWorkspace
      initialPage={page}
      initialSchemaReady={schemaReady}
      userEmail={user.email ?? ""}
    />
  );
}
