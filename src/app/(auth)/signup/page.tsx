import type { Metadata } from "next";
import { SignUpForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Claim your page",
  description:
    "Create your FolioPage account and verify with a 6-digit email OTP.",
};

interface SignUpPageProps {
  searchParams: Promise<{
    slug?: string;
  }>;
}

export default async function SignUpPage({ searchParams }: SignUpPageProps) {
  const params = await searchParams;

  return <SignUpForm initialSlug={params.slug} />;
}
