import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-alfonso-sky px-5 py-8 sm:px-10">
      <header className="mx-auto w-full max-w-[1200px]">
        <BrandLogo />
      </header>

      <main className="mx-auto max-w-md text-center py-16">
        <span className="inline-block rounded-[5px] bg-[#e7ef95] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1a2023]">
          404 · NOT FOUND
        </span>
        <h1 className="mt-4 text-3xl sm:text-4xl font-medium tracking-[-0.045em] text-[#1a2023]">
          This handle has not been claimed yet.
        </h1>
        <p className="mt-2.5 text-sm text-[#4f5b60] leading-relaxed">
          Reserve this page URL or return to the FolioPage home screen.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5">
          <Button
            asChild
            className="h-10 rounded-[8px] bg-[#1a2023] text-[#fefefb] w-full sm:w-auto shadow-none"
          >
            <Link href="/signup">Claim your page</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-10 rounded-[8px] border-[#dde3e4] bg-[#fefefb] w-full sm:w-auto shadow-none"
          >
            <Link href="/">
              <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
              Back to site
            </Link>
          </Button>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-[1200px] text-center text-xs text-[#5d686d]">
        foliopage® · Structured business presence
      </footer>
    </div>
  );
}
