import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to manage your FolioPage business presence.",
};

interface LoginPageProps {
  searchParams: Promise<{
    next?: string;
    error?: string;
    email?: string;
  }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <LoginForm
      nextPath={params.next}
      initialError={params.error}
      initialEmail={params.email}
    />
  );
}
