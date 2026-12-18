import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Eye } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { BusinessPageRenderer } from "@/components/page-renderer/business-page-renderer";
import { getPublicBusinessPageBySlug } from "@/lib/pages/queries";
import { pageSlugSchema } from "@/lib/pages/schema";

interface PublicSlugPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: PublicSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { page } = await getPublicBusinessPageBySlug(slug);

  if (!page) {
    return {
      title: `/${slug}`,
      description: "Claim or publish your structured business page on FolioPage.",
    };
  }

  const title = page.category
    ? `${page.businessName} · ${page.category}`
    : page.businessName;
  const description =
    page.tagline ||
    page.sections.hero.data.subheadline ||
    `${page.businessName} — structured presence on FolioPage.`;

  return {
    title: {
      absolute: title,
    },
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function PublicSlugPage({ params }: PublicSlugPageProps) {
  const { slug } = await params;
  const parsedSlug = pageSlugSchema.safeParse(slug);

  if (!parsedSlug.success) {
    notFound();
  }

  const cleanSlug = parsedSlug.data;
  const { page, isOwnerPreview } = await getPublicBusinessPageBySlug(cleanSlug);

  if (!page) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-alfonso-sky px-5 py-8 sm:px-10 text-[#1a2023]">
        <header className="mx-auto flex w-full max-w-[1040px] items-center justify-between">
          <BrandLogo />
          <Link
            href="/login"
            className="text-xs font-medium text-[#5d686d] hover:text-[#1a2023] transition-colors"
          >
            Owner sign in
          </Link>
        </header>

        <main className="mx-auto max-w-md text-center py-16">
          <span className="inline-block rounded-[5px] bg-[#e7ef95] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#1a2023]">
            foliopage.co/{cleanSlug}
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-medium tracking-[-0.045em] text-[#1a2023] leading-[1.08]">
            This page isn&rsquo;t live yet.
          </h1>
          <p className="mt-3 text-sm text-[#4f5b60] leading-relaxed">
            Either this handle hasn&rsquo;t been claimed yet, or its owner
            currently has it saved as a private draft.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <Button
              asChild
              className="h-10.5 rounded-[8px] bg-[#1a2023] hover:bg-[#273035] text-[#fefefb] w-full sm:w-auto px-5 shadow-none"
            >
              <Link href={`/signup?slug=${encodeURIComponent(cleanSlug)}`}>
                Claim /{cleanSlug}
                <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-10.5 rounded-[8px] border-[#dde3e4] bg-[#fefefb] w-full sm:w-auto px-4 shadow-none"
            >
              <Link href="/">
                <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
                Explore FolioPage
              </Link>
            </Button>
          </div>
        </main>

        <footer className="mx-auto w-full max-w-[1040px] text-center text-xs text-[#5d686d]">
          foliopage® · Structured business presence
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {isOwnerPreview && (
        <div className="sticky top-0 z-50 border-b border-[#2a353b] bg-[#161c1f] px-4 py-2 text-xs text-[#f2f6f7]">
          <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#e7ef95] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#161c1f]">
                <Eye className="h-3 w-3" />
                Draft preview
              </span>
              <span className="text-[#c5d0d5]">
                Only visible to you. Click <strong>Publish page</strong> in your
                workspace to make /{page.slug} public.
              </span>
            </span>

            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1 font-medium text-[#e7ef95] hover:underline underline-offset-4"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to workspace
            </Link>
          </div>
        </div>
      )}

      <div className="flex-1">
        <BusinessPageRenderer page={page} />
      </div>
    </div>
  );
}
