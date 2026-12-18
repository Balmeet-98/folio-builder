import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  ChevronRight,
  Compass,
  Sparkles,
  Stethoscope,
} from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { Navbar } from "@/components/landing/navbar";
import { HeroHandleClaim } from "@/components/landing/hero-handle-claim";
import { InteractiveSectionDemo } from "@/components/landing/interactive-section-demo";
import {
  NumberedIndustryTabs,
  PricingSection,
  SectionExplorer,
} from "@/components/landing/interactive-sections-explorer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

const FAQS = [
  {
    q: "How is FolioPage different from Framer, Wix, or Squarespace?",
    a: "Canvas website builders drop you into a visual design editor with layers, breakpoints, and padding controls. FolioPage removes the visual editor completely: you toggle the sections your business needs, pick a crafted layout template inside each section, and fill in plain forms.",
  },
  {
    q: "Why focus purely on informational pages instead of complex functionality?",
    a: "Studios, consultants, specialists, and local service businesses rarely sell shopping-cart items online. Clients visit to judge credibility, review services and past work, read common questions, and reach out via phone, WhatsApp, or email. Doing that one job exceptionally well produces a faster, cleaner page.",
  },
  {
    q: "What happens to my text if I switch a section's layout template?",
    a: "Nothing is lost. Every section stores structured information—like service titles and prices, or FAQ question-and-answer pairs—separately from its layout template. You can switch your FAQ from an accordion to a two-column sheet in one click.",
  },
  {
    q: "Can I manage and update my page directly from my phone?",
    a: "Yes. Because setup is 100% form-based—simple inputs and toggle switches—you can update opening hours, adjust pricing, or add a new project from your phone in under a minute without breaking mobile alignment.",
  },
  {
    q: "How does account security and OTP verification work?",
    a: "Accounts use production Supabase Auth with 6-digit email OTP verification for sign-up confirmation and password recovery.",
  },
];

export default async function HomePage() {
  let isAuthenticated = false;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      isAuthenticated = Boolean(user);
    } catch {
      isAuthenticated = false;
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f9faf7] text-[#1a2023]">
      {/* SKY-ATMOSPHERE WRAPPER COVERING NAVBAR + HERO + FLOATING WORKSPACE */}
      <div className="bg-alfonso-sky">
        <Navbar isAuthenticated={isAuthenticated} />

        {/* HERO */}
        <section className="pt-10 pb-16 sm:pt-16 sm:pb-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              {/* Alfonso-style frosted announcement badge with Citron NEW chip */}
              <a
                href="#workspace"
                className="inline-flex items-center gap-2 rounded-[6px] border border-white/80 bg-[#f9faf7]/72 backdrop-blur-xs px-2.5 py-1 text-xs font-medium text-[#1a2023] shadow-[0_1px_3px_rgba(26,32,35,0.04)] hover:bg-[#fefefb] transition-colors"
              >
                <span className="rounded-[3.5px] bg-[#e7ef95] px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.04em] text-[#1a2023]">
                  NEW
                </span>
                <span>Section-based business pages. Zero design editor.</span>
              </a>

              <h1 className="mt-6 text-[44px] sm:text-[68px] lg:text-[88px] font-medium tracking-[-0.06em] text-[#1a2023] leading-[0.98]">
                Less page building.
                <br />
                More presence.
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-[15.5px] sm:text-[17px] text-[#465257] leading-[1.58] tracking-[-0.01em]">
                Turn scattered social bios and outdated PDFs into one considered
                page. Toggle the sections you need, pick a layout per section,
                and publish at{" "}
                <span className="font-medium text-[#1a2023]">
                  foliopage.co/your-business
                </span>
                .
              </p>

              <div className="mt-8 flex flex-col items-center gap-3.5">
                <HeroHandleClaim centered />
                <div className="flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#4f5b60]">
                  <a
                    href="#how-it-works"
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[#1a2023] hover:opacity-75 transition-opacity"
                  >
                    <span>How it works</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </a>
                  <span aria-hidden="true" className="text-[#c5ccce]">
                    ·
                  </span>
                  <span className="shrink-0 whitespace-nowrap">
                    No canvas editor
                  </span>
                  <span aria-hidden="true" className="text-[#c5ccce]">
                    ·
                  </span>
                  <span className="shrink-0 whitespace-nowrap">
                    Live in 5 minutes
                  </span>
                </div>
              </div>
            </div>

            {/* FLOATING INTERACTIVE WORKSPACE PREVIEW */}
            <div className="mt-12 sm:mt-16">
              <InteractiveSectionDemo />
            </div>

            {/* QUIET AUDIENCE BAR BELOW WORKSPACE */}
            <div className="mt-12 pt-8 border-t border-[#dde3e4]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#5d686d] leading-snug">
                BUILT FOR WORK WHERE
                <br className="hidden sm:inline" /> ONLINE PRESENCE MATTERS.
              </p>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-5 sm:gap-8 text-[13px] font-medium text-[#1a2023]/85">
                <span className="inline-flex items-center gap-2">
                  <Compass className="h-4 w-4 text-[#5d686d] stroke-[1.75]" />
                  Architecture & Interiors
                </span>
                <span className="inline-flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-[#5d686d] stroke-[1.75]" />
                  Independent Advisors
                </span>
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#5d686d] stroke-[1.75]" />
                  Creative Studios
                </span>
                <span className="inline-flex items-center gap-2">
                  <Stethoscope className="h-4 w-4 text-[#5d686d] stroke-[1.75]" />
                  Private Clinics
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <main className="flex-1">
        {/* EDITORIAL STATEMENT SECTION (Alfonso two-tone headline + left micro-rail) */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:items-start">
              <div className="space-y-1 pt-2">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#1a2023]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1a2023]" />A
                  LITTLE LESS FRICTION.
                </p>
                <p className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#5d686d] pl-3.5">
                  FOLIOPAGE / 01
                </p>
              </div>

              <div className="max-w-4xl">
                <h2 className="text-[34px] sm:text-[52px] lg:text-[66px] font-medium tracking-[-0.052em] leading-[1.05] text-[#1a2023]">
                  Serious businesses need a credible home online.{" "}
                  <span className="text-[#727e84]">
                    We removed the complicated editor in between.
                  </span>
                </h2>
                <p className="mt-6 max-w-xl text-[15.5px] text-[#5d686d] leading-[1.6]">
                  Less wrestling with mobile breakpoints. Less staring at empty
                  template boxes you cannot fill. Just structured sections that
                  present your business cleanly from day one.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3-CARD PASTEL BENTO (Alfonso 01 / 02 / 03 vertical pastel cards) */}
        <section id="how-it-works" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#5d686d]">
                  A BETTER WAY ONLINE · 01
                </p>
                <h2 className="mt-3 text-[34px] sm:text-[48px] lg:text-[58px] font-medium tracking-[-0.05em] leading-[1.05] text-[#1a2023]">
                  Pick your sections.{" "}
                  <span className="text-[#727e84]">Publish with certainty.</span>
                </h2>
              </div>
              <p className="max-w-xs text-sm text-[#5d686d] leading-relaxed">
                Select what applies to your business, choose a section style,
                and let the system handle typography and responsiveness.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {/* Card 01 — Soft Sky Blue */}
              <div className="rounded-[16px] bg-[#e3f1fc] border border-[#cde3f5] p-6 sm:p-7 flex flex-col justify-between min-h-[380px]">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#3a556a]">
                    01 / TOGGLE SECTIONS
                  </span>
                  <h3 className="mt-3 text-[24px] sm:text-[27px] font-medium tracking-[-0.04em] leading-[1.12] text-[#1a2023]">
                    Only the blocks
                    <br />
                    your business needs.
                  </h3>
                  <p className="mt-2.5 text-[13.5px] text-[#3d515c] leading-relaxed">
                    Skip awkward placeholder sections. Turn on Services,
                    Portfolio, FAQ, or Hours—and leave out the rest.
                  </p>
                </div>

                {/* Miniature UI Snippet */}
                <div className="mt-7 rounded-[12px] bg-[#fefefb] border border-[#d0e2f0] p-3.5 shadow-[0_8px_20px_-12px_rgba(26,32,35,0.1)] space-y-2">
                  {[
                    { name: "Services & Pricing", active: true },
                    { name: "Selected Portfolio", active: true },
                    { name: "Client FAQ", active: true },
                    { name: "Press & Logos", active: false },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between rounded-[7px] bg-[#f7faf9] px-3 py-1.5 text-xs"
                    >
                      <span
                        className={
                          row.active
                            ? "font-medium text-[#1a2023]"
                            : "text-[#6a777e] line-through"
                        }
                      >
                        {row.name}
                      </span>
                      <span
                        className={
                          row.active
                            ? "rounded-[4px] bg-[#1a2023] px-1.5 py-0.5 text-[10px] font-medium text-[#fefefb]"
                            : "rounded-[4px] bg-[#e6ebec] px-1.5 py-0.5 text-[10px] text-[#6a777e]"
                        }
                      >
                        {row.active ? "Active" : "Off"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 02 — Soft Mineral Sage/Cream */}
              <div className="rounded-[16px] bg-[#eef1ea] border border-[#dce2d6] p-6 sm:p-7 flex flex-col justify-between min-h-[380px]">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#525e54]">
                    02 / SECTION TEMPLATES
                  </span>
                  <h3 className="mt-3 text-[24px] sm:text-[27px] font-medium tracking-[-0.04em] leading-[1.12] text-[#1a2023]">
                    Multiple layouts.
                    <br />
                    One coherent page.
                  </h3>
                  <p className="mt-2.5 text-[13.5px] text-[#4e5952] leading-relaxed">
                    Every section comes with multiple layout variants that
                    automatically inherit one clean typographic scale.
                  </p>
                </div>

                {/* Miniature UI Snippet */}
                <div className="mt-7 rounded-[12px] bg-[#fefefb] border border-[#dce2d6] p-4 shadow-[0_8px_20px_-12px_rgba(26,32,35,0.1)] space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-[#5d686d]">
                    <span className="font-semibold uppercase tracking-wider">
                      FAQ Section Style
                    </span>
                    <span>3 options</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {["Accordion", "2-Col Q&A", "Minimal"].map((style, i) => (
                      <div
                        key={style}
                        className={
                          i === 0
                            ? "rounded-[7px] border border-[#1a2023] bg-[#1a2023] px-2.5 py-2 text-center text-[11px] font-medium text-[#fefefb]"
                            : "rounded-[7px] border border-[#dde3e4] bg-[#f9faf7] px-2.5 py-2 text-center text-[11px] text-[#5d686d]"
                        }
                      >
                        {style}
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-[#5d686d] pt-0.5">
                    Switching layout preserves all your typed Q&A entries.
                  </p>
                </div>
              </div>

              {/* Card 03 — Soft Citron Botanical Tint */}
              <div className="rounded-[16px] bg-[#f1f4d8] border border-[#dfe5b5] p-6 sm:p-7 flex flex-col justify-between min-h-[380px]">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#4f5630]">
                    03 / INSTANT HANDLE
                  </span>
                  <h3 className="mt-3 text-[24px] sm:text-[27px] font-medium tracking-[-0.04em] leading-[1.12] text-[#1a2023]">
                    Plain form inputs.
                    <br />
                    Live on your URL.
                  </h3>
                  <p className="mt-2.5 text-[13.5px] text-[#4c5339] leading-relaxed">
                    Fill in your details from desktop or phone and share a fast,
                    trustworthy link across Google Maps, bios, and proposals.
                  </p>
                </div>

                {/* Miniature UI Snippet */}
                <div className="mt-7 rounded-[12px] bg-[#fefefb] border border-[#dfe5b5] p-4 shadow-[0_8px_20px_-12px_rgba(26,32,35,0.1)] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#1a2023]">
                      foliopage.co/atelier-kanso
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#e7ef95] px-2 py-0.5 text-[10px] font-semibold text-[#1a2023]">
                      <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                      Live
                    </span>
                  </div>
                  <div className="rounded-[8px] bg-[#f7f8f3] p-2.5 text-[11.5px] text-[#4f5b60]">
                    &ldquo;Updated spring consultation pricing from mobile — live
                    immediately.&rdquo;
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE SECTION LIBRARY EXPLORER */}
        <section
          id="sections"
          className="scroll-mt-20 border-t border-[#dde3e4] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#5d686d]">
                MODULAR SECTION CATALOGUE
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[48px] lg:text-[58px] font-medium tracking-[-0.05em] leading-[1.05] text-[#1a2023]">
                Every essential block.{" "}
                <span className="text-[#727e84]">Considered from the start.</span>
              </h2>
              <p className="mt-4 text-[15px] text-[#5d686d] leading-relaxed">
                Select any section below to inspect the plain form fields you
                fill out and the interchangeable layout templates available.
              </p>
            </div>

            <SectionExplorer />
          </div>
        </section>

        {/* NUMBERED INDUSTRY FLOWS ON COOL MIST BAND (#eff4f5) */}
        <section
          id="industries"
          className="scroll-mt-20 bg-[#eff4f5] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#5d686d]">
                MADE FOR YOUR KIND OF WORK · 02
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[48px] lg:text-[58px] font-medium tracking-[-0.05em] leading-[1.05] text-[#1a2023]">
                Different businesses.{" "}
                <span className="text-[#727e84]">One calm structure.</span>
              </h2>
              <p className="mt-4 text-[15px] text-[#5d686d] leading-relaxed">
                Explore how studios, independent advisors, and private clinics
                assemble completely different pages from the same modular
                section engine.
              </p>
            </div>

            <NumberedIndustryTabs />
          </div>
        </section>

        {/* PRICING SECTION */}
        <section id="pricing" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#5d686d]">
                A PLAN FOR YOUR PRESENCE
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[48px] lg:text-[58px] font-medium tracking-[-0.05em] leading-[1.05] text-[#1a2023]">
                Start with your handle.{" "}
                <span className="text-[#727e84]">Make room to grow.</span>
              </h2>
            </div>

            <PricingSection />
          </div>
        </section>

        {/* ASYMMETRIC FAQ SECTION */}
        <section
          id="faq"
          className="scroll-mt-20 border-t border-[#dde3e4] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#5d686d]">
                  A LITTLE MORE CLARITY
                </p>
                <h2 className="mt-3 text-[34px] sm:text-[46px] font-medium tracking-[-0.05em] leading-[1.06] text-[#1a2023]">
                  Good questions.
                  <br />
                  <span className="text-[#727e84]">Clear answers.</span>
                </h2>
                <p className="mt-4 max-w-sm text-sm text-[#5d686d] leading-relaxed">
                  How modular sections, interchangeable layouts, and 6-digit OTP
                  account protection work together.
                </p>
                <div className="mt-6">
                  <Link
                    href="/signup"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1a2023] hover:opacity-75 transition-opacity"
                  >
                    <span>Ready to start? Claim your page</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] px-6 py-2">
                <Accordion type="single" collapsible defaultValue="faq-0">
                  {FAQS.map((item, idx) => (
                    <AccordionItem
                      key={item.q}
                      value={`faq-${idx}`}
                      className="border-[#dde3e4] last:border-b-0"
                    >
                      <AccordionTrigger className="py-5 text-left text-[15px] font-medium tracking-[-0.015em] text-[#1a2023] hover:no-underline">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="pb-5 text-[14px] leading-[1.6] text-[#5d686d]">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING SKY-WASH BANNER */}
        <section className="bg-alfonso-closing border-t border-[#dde3e4]/60 py-20 sm:py-28">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#4c5b63]">
              THE NEXT HANDLE IS YOURS.
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-[38px] sm:text-[56px] lg:text-[68px] font-medium tracking-[-0.055em] leading-[1.01] text-[#1a2023]">
              Give your business
              <br />a considered home.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] text-[#4c5b63]">
              Verify your email with a 6-digit code and reserve your clean URL
              in under a minute.
            </p>
            <div className="mt-8">
              <HeroHandleClaim placeholder="your-business" centered />
            </div>
          </div>
        </section>
      </main>

      {/* MULTI-COLUMN ALFONSO-STYLE FOOTER */}
      <footer className="border-t border-[#dde3e4] bg-[#f9faf7] pt-16 pb-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr] pb-14 border-b border-[#dde3e4]">
            <div className="space-y-3">
              <BrandLogo />
              <p className="max-w-xs text-[13.5px] text-[#5d686d] leading-relaxed">
                Structured informational pages for businesses where appearance
                and credibility matter.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#1a2023]">Explore</p>
              <ul className="mt-3 space-y-2 text-[13px] text-[#5d686d]">
                <li>
                  <a
                    href="#workspace"
                    className="hover:text-[#1a2023] transition-colors"
                  >
                    Interactive workspace
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="hover:text-[#1a2023] transition-colors"
                  >
                    How it works
                  </a>
                </li>
                <li>
                  <a
                    href="#sections"
                    className="hover:text-[#1a2023] transition-colors"
                  >
                    Section catalogue
                  </a>
                </li>
                <li>
                  <a
                    href="#industries"
                    className="hover:text-[#1a2023] transition-colors"
                  >
                    Industries
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#1a2023]">Account</p>
              <ul className="mt-3 space-y-2 text-[13px] text-[#5d686d]">
                <li>
                  <Link
                    href="/signup"
                    className="hover:text-[#1a2023] transition-colors"
                  >
                    Claim your page
                  </Link>
                </li>
                <li>
                  <Link
                    href="/login"
                    className="hover:text-[#1a2023] transition-colors"
                  >
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link
                    href="/forgot-password"
                    className="hover:text-[#1a2023] transition-colors"
                  >
                    Password recovery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-1 hover:text-[#1a2023] transition-colors"
                  >
                    Workspace
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#1a2023]">System</p>
              <ul className="mt-3 space-y-2 text-[13px] text-[#5d686d]">
                <li>
                  <a
                    href="#pricing"
                    className="hover:text-[#1a2023] transition-colors"
                  >
                    Plans & pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="hover:text-[#1a2023] transition-colors"
                  >
                    Questions & answers
                  </a>
                </li>
                <li className="inline-flex items-center gap-1.5 text-[#1a2023]">
                  <Building2 className="h-3.5 w-3.5 text-[#5d686d]" />
                  <span>Supabase 6-digit OTP</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5d686d]">
            <span>© {new Date().getFullYear()} FolioPage · Structured business presence</span>
            <span>Illustrative studio specimens & preview pricing.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
