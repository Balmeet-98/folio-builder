"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  Check,
  ChevronRight,
  HelpCircle,
  Image as ImageIcon,
  ListChecks,
  PhoneCall,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CategoryFilter = "all" | "offerings" | "proof" | "conversion";

interface SectionBlockItem {
  id: string;
  name: string;
  category: Exclude<CategoryFilter, "all">;
  categoryLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  headline: string;
  layouts: string[];
  formFields: string;
  renderedOutcome: string;
}

const SECTION_BLOCKS: SectionBlockItem[] = [
  {
    id: "services",
    name: "Services & Packages",
    category: "offerings",
    categoryLabel: "Offerings",
    icon: Briefcase,
    headline: "Turn a messy price list into structured offerings.",
    layouts: ["Editorial Ruled List", "3-Tier Package Cards", "Compact Menu"],
    formFields: "Service title, short scope summary, starting price or duration",
    renderedOutcome:
      "Clean typographic menu or comparison tiers with zero broken columns",
  },
  {
    id: "portfolio",
    name: "Portfolio & Showcase",
    category: "proof",
    categoryLabel: "Proof",
    icon: ImageIcon,
    headline: "Present past projects without formatting galleries.",
    layouts: ["2-Column Case Cards", "Chronological Index", "Editorial Grid"],
    formFields: "Project title, year or tag, cover photo, two-sentence summary",
    renderedOutcome:
      "Balanced visual showcase that adapts from 2 items to 12 automatically",
  },
  {
    id: "faq",
    name: "Client FAQ",
    category: "conversion",
    categoryLabel: "Conversion",
    icon: HelpCircle,
    headline: "Answer recurring questions before prospects call.",
    layouts: ["Expandable Accordion", "2-Column Q&A Sheet", "Minimal Rows"],
    formFields: "Simple Question + Answer pairs (reorder or toggle anytime)",
    renderedOutcome:
      "Crisp, scannable answers that switch layouts without retyping",
  },
  {
    id: "credentials",
    name: "Bio & Credentials",
    category: "proof",
    categoryLabel: "Proof",
    icon: UserCheck,
    headline: "Put authority and experience front and center.",
    layouts: ["Split Portrait & Bio", "Practice Highlights Bar"],
    formFields: "Founder portrait, narrative bio, licenses, years in practice",
    renderedOutcome:
      "Immediate personal trust for advisors, clinicians, and specialists",
  },
  {
    id: "process",
    name: "How We Work",
    category: "offerings",
    categoryLabel: "Offerings",
    icon: ListChecks,
    headline: "Show clients what happens after they inquire.",
    layouts: ["Numbered Step Timeline", "3-Column Journey Cards"],
    formFields: "3 to 4 step titles and plain-language descriptions",
    renderedOutcome:
      "Removes hesitation for high-ticket custom service engagements",
  },
  {
    id: "contact",
    name: "Hours & Direct Reach",
    category: "conversion",
    categoryLabel: "Conversion",
    icon: PhoneCall,
    headline: "Make calling, messaging, or visiting effortless.",
    layouts: ["Direct Action Bar", "Studio Card with Schedule"],
    formFields: "Phone, pre-filled WhatsApp number, address, opening hours",
    renderedOutcome:
      "One-tap Call, WhatsApp inquiry, and Google Maps directions",
  },
];

export function SectionExplorer() {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [selectedId, setSelectedId] = useState<string>("services");
  const [selectedLayoutIdx, setSelectedLayoutIdx] = useState<number>(0);

  const visibleBlocks =
    filter === "all"
      ? SECTION_BLOCKS
      : SECTION_BLOCKS.filter((b) => b.category === filter);

  const activeBlock =
    SECTION_BLOCKS.find((b) => b.id === selectedId) ?? SECTION_BLOCKS[0];

  return (
    <div className="space-y-8">
      {/* Category Filter Pills (Alfonso integration filter style) */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            { id: "all", label: "All sections" },
            { id: "offerings", label: "Offerings" },
            { id: "proof", label: "Proof" },
            { id: "conversion", label: "Conversion" },
          ] as const
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(tab.id);
                const firstMatch =
                  tab.id === "all"
                    ? SECTION_BLOCKS[0]
                    : SECTION_BLOCKS.find((b) => b.category === tab.id);
                if (firstMatch) {
                  setSelectedId(firstMatch.id);
                  setSelectedLayoutIdx(0);
                }
              }}
              className={cn(
                "rounded-[7px] px-3.5 py-1.5 text-xs font-medium transition-colors",
                active
                  ? "bg-[#1a2023] text-[#fefefb]"
                  : "bg-[#eff3f1] text-[#5d686d] hover:text-[#1a2023]"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Left Grid of Section Tiles + Right Connection/Anatomy Preview */}
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div className="grid gap-2.5 sm:grid-cols-2">
          {visibleBlocks.map((block) => {
            const Icon = block.icon;
            const isSelected = activeBlock.id === block.id;
            return (
              <button
                key={block.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedId(block.id);
                  setSelectedLayoutIdx(0);
                }}
                className={cn(
                  "flex items-start gap-3 rounded-[12px] border p-4 text-left transition-all",
                  isSelected
                    ? "border-[#1a2023] bg-[#fefefb] shadow-[0_10px_28px_-16px_rgba(26,32,35,0.16)]"
                    : "border-[#dde3e4] bg-[#fefefb]/65 hover:bg-[#fefefb]"
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] transition-colors",
                    isSelected
                      ? "bg-[#e7ef95] text-[#1a2023]"
                      : "bg-[#eff4f5] text-[#1a2023]"
                  )}
                >
                  <Icon className="h-4 w-4 stroke-[1.75]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13.5px] font-medium tracking-[-0.015em] text-[#1a2023]">
                    {block.name}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-[#5d686d]">
                    {block.categoryLabel} · {block.layouts.length} templates
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Preview Panel (Alfonso CONNECTION PREVIEW card grammar) */}
        <div className="rounded-[14px] border border-[#dde3e4] bg-[#eff4f5]/75 p-6 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#5d686d]">
              SECTION ANATOMY
            </span>
            <span className="rounded-[4px] bg-[#fefefb] border border-[#dde3e4] px-2 py-0.5 text-[10.5px] font-medium text-[#5d686d]">
              {activeBlock.layouts.length} interchangeable layouts
            </span>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.035em] text-[#1a2023] leading-[1.15]">
              {activeBlock.headline}
            </h3>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {activeBlock.layouts.map((layout, idx) => (
                <button
                  key={layout}
                  type="button"
                  onClick={() => setSelectedLayoutIdx(idx)}
                  className={cn(
                    "rounded-[6px] px-2.5 py-1 text-[11.5px] font-medium transition-colors",
                    selectedLayoutIdx === idx
                      ? "bg-[#1a2023] text-[#fefefb]"
                      : "bg-[#fefefb] text-[#5d686d] border border-[#dde3e4] hover:text-[#1a2023]"
                  )}
                >
                  {layout}
                </button>
              ))}
            </div>
          </div>

          <ol className="space-y-2.5">
            {[
              {
                num: "01",
                tag: "FORM INPUT",
                text: activeBlock.formFields,
              },
              {
                num: "02",
                tag: "SELECTED LAYOUT",
                text:
                  activeBlock.layouts[selectedLayoutIdx] ??
                  activeBlock.layouts[0],
              },
              {
                num: "03",
                tag: "LIVE OUTPUT",
                text: activeBlock.renderedOutcome,
              },
            ].map((step) => (
              <li
                key={step.num}
                className="flex items-start gap-3.5 rounded-[10px] border border-[#dde3e4] bg-[#fefefb] p-3.5"
              >
                <span className="rounded-[5px] bg-[#eff4f5] px-2 py-0.5 font-mono text-[11px] font-medium text-[#1a2023]">
                  {step.num}
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
                    {step.tag}
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-[#1a2023]">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex items-center justify-between pt-1">
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1a2023] hover:opacity-75 transition-opacity"
            >
              <span>Claim your page with this section</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const INDUSTRY_STORIES = [
  {
    num: "01",
    tab: "Architecture & Interiors",
    eyebrow: "EXAMPLE / 01 — SPATIAL & CRAFT",
    slug: "atelier-kanso",
    heading: "High-ticket trust, without agency delays.",
    description:
      "Homeowners and commercial clients evaluate your visual taste in seconds. Present curated renovation projects, scope tiers, and a direct consultation link on one calm URL.",
    before: "Scattered Instagram highlights and outdated PDF portfolios",
    after: "A structured showcase at foliopage.co/atelier-kanso",
    stack: ["Editorial Masthead", "2-Col Project Cards", "3-Step Process", "WhatsApp CTA"],
  },
  {
    num: "02",
    tab: "Advisory & Consulting",
    eyebrow: "EXAMPLE / 02 — INDEPENDENT PRACTICE",
    slug: "maren-partner",
    heading: "Authority that holds up in boardrooms.",
    description:
      "When prospects click your link from LinkedIn, a podcast, or a warm referral, replace generic bio-link lists with clear positioning, engagement retainers, and case outcomes.",
    before: "A plain LinkedIn bio or half-finished personal site",
    after: "A sharp practice brief at foliopage.co/maren-partner",
    stack: ["Positioning Bio", "Retainer Tiers", "Selected Outcomes", "2-Column FAQ"],
  },
  {
    num: "03",
    tab: "Clinics & Private Studios",
    eyebrow: "EXAMPLE / 03 — WELLNESS & SPECIALISTS",
    slug: "kora-skin",
    heading: "Clinical calm that converts first-time visitors.",
    description:
      "Give clients the exact answers they search for: transparent treatment menus, practitioner credentials, first-visit FAQs, studio hours, and one-tap calling.",
    before: "Blurry menu screenshots and buried phone numbers",
    after: "An always-accurate treatment page at foliopage.co/kora-skin",
    stack: ["Treatment Menu", "Practitioner Credentials", "Accordion FAQ", "Hours & Map"],
  },
];

export function NumberedIndustryTabs() {
  const [activeIdx, setActiveIdx] = useState(0);
  const story = INDUSTRY_STORIES[activeIdx];

  return (
    <div className="space-y-8">
      {/* Alfonso numbered horizontal tab strip: 01 ... 02 ... 03 */}
      <div
        role="tablist"
        aria-label="Industry examples"
        className="flex flex-wrap gap-2 border-b border-[#d5dfe1] pb-4"
      >
        {INDUSTRY_STORIES.map((item, idx) => {
          const selected = activeIdx === idx;
          return (
            <button
              key={item.num}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "inline-flex items-center gap-2.5 rounded-[8px] px-4 py-2 text-[13px] font-medium transition-all",
                selected
                  ? "bg-[#1a2023] text-[#fefefb]"
                  : "bg-[#fefefb]/70 text-[#5d686d] hover:text-[#1a2023] border border-[#dde3e4]"
              )}
            >
              <span
                className={cn(
                  "font-mono text-[11px]",
                  selected ? "text-[#e7ef95]" : "text-[#5d686d]"
                )}
              >
                {item.num}
              </span>
              <span>{item.tab}</span>
            </button>
          );
        })}
      </div>

      {/* Story Split Card */}
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] rounded-[16px] border border-[#d8e1e2] bg-[#fefefb] p-6 sm:p-9 shadow-[0_14px_40px_-24px_rgba(26,32,35,0.1)]">
        <div className="flex flex-col justify-between gap-6">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#5d686d]">
              {story.eyebrow}
            </p>
            <h3 className="mt-3 text-2xl sm:text-[32px] font-medium tracking-[-0.04em] text-[#1a2023] leading-[1.1]">
              {story.heading}
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] text-[#5d686d] leading-relaxed">
              {story.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <Button
              asChild
              className="h-10 rounded-[8px] bg-[#1a2023] hover:bg-[#273035] text-[#fefefb] px-4 text-[13px] font-medium shadow-none"
            >
              <Link href={`/signup?slug=${story.slug}`}>
                Claim your page
                <ChevronRight className="ml-1.5 h-3.5 w-3.5" />
              </Link>
            </Button>
            <span className="text-[11.5px] text-[#5d686d]">
              Illustrative specimen · Ready in 5 minutes
            </span>
          </div>
        </div>

        {/* Right From -> To & Active Section Stack */}
        <div className="rounded-[12px] border border-[#dde3e4] bg-[#f6f8f6] p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="rounded-[9px] border border-[#dde3e4] bg-[#fefefb] p-3.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
                FROM
              </span>
              <p className="mt-1 text-[13px] text-[#5d686d]">{story.before}</p>
            </div>

            <div className="rounded-[9px] border border-[#c7dfef] bg-[#daecf8]/60 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1a2023]">
                  TO
                </span>
                <span className="rounded-[4px] bg-[#e7ef95] px-1.5 py-0.5 text-[10px] font-semibold text-[#1a2023]">
                  Live URL
                </span>
              </div>
              <p className="mt-1 text-[13.5px] font-medium text-[#1a2023]">
                {story.after}
              </p>
            </div>
          </div>

          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
              ENABLED SECTION STACK
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {story.stack.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1 rounded-[6px] border border-[#dde3e4] bg-[#fefefb] px-2.5 py-1 text-xs font-medium text-[#1a2023]"
                >
                  <Check className="h-3 w-3 text-[#315a41] stroke-[2.2]" />
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PricingSection() {
  const [yearly, setYearly] = useState(true);

  return (
    <div className="space-y-9">
      {/* Billing Toggle */}
      <div className="inline-flex items-center rounded-[8px] border border-[#dde3e4] bg-[#eff3f1] p-1">
        <button
          type="button"
          aria-pressed={!yearly}
          onClick={() => setYearly(false)}
          className={cn(
            "rounded-[6px] px-4 py-1.5 text-xs font-medium transition-all",
            !yearly
              ? "bg-[#fefefb] text-[#1a2023] shadow-2xs"
              : "text-[#5d686d] hover:text-[#1a2023]"
          )}
        >
          Monthly
        </button>
        <button
          type="button"
          aria-pressed={yearly}
          onClick={() => setYearly(true)}
          className={cn(
            "inline-flex items-center gap-2 rounded-[6px] px-4 py-1.5 text-xs font-medium transition-all",
            yearly
              ? "bg-[#fefefb] text-[#1a2023] shadow-2xs"
              : "text-[#5d686d] hover:text-[#1a2023]"
          )}
        >
          <span>Yearly</span>
          <span className="rounded-[4px] bg-[#e7ef95] px-1.5 py-0.5 text-[10px] font-semibold text-[#1a2023]">
            Save 25%
          </span>
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Tier 1 */}
        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-7 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-medium tracking-[-0.03em] text-[#1a2023]">
              Starter
            </h3>
            <p className="mt-1 text-[13.5px] text-[#5d686d]">
              Everything needed to get a credible informational page live.
            </p>

            <div className="mt-6 flex items-baseline gap-1.5">
              <span className="text-4xl font-medium tracking-[-0.04em] text-[#1a2023] tabular-nums">
                $0
              </span>
              <span className="text-xs text-[#5d686d]">Free handle</span>
            </div>
            <p className="mt-1 text-xs text-[#5d686d]">
              No credit card required to claim your URL.
            </p>

            <Button
              asChild
              variant="outline"
              className="mt-6 w-full h-10 rounded-[8px] border-[#dde3e4] bg-[#f9faf7] hover:bg-[#eff4f5] text-[#1a2023] text-[13px] font-medium"
            >
              <Link href="/signup">Claim your page</Link>
            </Button>

            <ul className="mt-6 space-y-2.5 border-t border-[#dde3e4] pt-5 text-[13px] text-[#5d686d]">
              {[
                "1 live page at foliopage.co/your-business",
                "Core informational sections (Hero, Services, FAQ, Contact)",
                "2 layout templates per section",
                "Mobile-optimized & instant updates",
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#1a2023] mt-0.5 stroke-[1.8]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tier 2 — Highlighted */}
        <div className="rounded-[14px] border border-[#1a2023] bg-[#fefefb] p-7 flex flex-col justify-between shadow-[0_18px_45px_-24px_rgba(26,32,35,0.18)] relative">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xl font-medium tracking-[-0.03em] text-[#1a2023]">
                Studio
              </h3>
              <span className="rounded-[5px] bg-[#e7ef95] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#1a2023]">
                Most chosen
              </span>
            </div>
            <p className="mt-1 text-[13.5px] text-[#5d686d]">
              Full section catalogue and elevated brand presentation.
            </p>

            <div className="mt-6 flex items-baseline gap-1.5">
              <span className="text-4xl font-medium tracking-[-0.04em] text-[#1a2023] tabular-nums">
                ${yearly ? "9" : "12"}
              </span>
              <span className="text-xs text-[#5d686d]">per month</span>
            </div>
            <p className="mt-1 text-xs text-[#5d686d]">
              {yearly ? "Billed annually." : "Billed monthly."} Illustrative plan preview.
            </p>

            <Button
              asChild
              className="mt-6 w-full h-10 rounded-[8px] bg-[#1a2023] hover:bg-[#273035] text-[#fefefb] text-[13px] font-medium shadow-none"
            >
              <Link href="/signup">Claim your page</Link>
            </Button>

            <ul className="mt-6 space-y-2.5 border-t border-[#dde3e4] pt-5 text-[13px] text-[#1a2023]/85">
              {[
                "All 8 modular sections & every layout template",
                "High-resolution project & showcase galleries",
                "Custom OpenGraph social & WhatsApp preview cards",
                "Print-ready QR code for cards & storefronts",
                "Remove platform footer badge",
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#315a41] mt-0.5 stroke-[2]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tier 3 */}
        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-medium tracking-[-0.03em] text-[#1a2023]">
                Practice
              </h3>
              <Building2 className="h-4 w-4 text-[#5d686d]" />
            </div>
            <p className="mt-1 text-[13.5px] text-[#5d686d]">
              For multi-partner agencies, brokerages, and multi-location studios.
            </p>

            <div className="mt-6 flex items-baseline gap-1.5">
              <span className="text-4xl font-medium tracking-[-0.04em] text-[#1a2023] tabular-nums">
                ${yearly ? "24" : "32"}
              </span>
              <span className="text-xs text-[#5d686d]">per month</span>
            </div>
            <p className="mt-1 text-xs text-[#5d686d]">
              Manage up to 10 team or location handles.
            </p>

            <Button
              asChild
              variant="outline"
              className="mt-6 w-full h-10 rounded-[8px] border-[#dde3e4] bg-[#f9faf7] hover:bg-[#eff4f5] text-[#1a2023] text-[13px] font-medium"
            >
              <Link href="/signup">Claim your page</Link>
            </Button>

            <ul className="mt-6 space-y-2.5 border-t border-[#dde3e4] pt-5 text-[13px] text-[#5d686d]">
              {[
                "Everything in Studio",
                "Up to 10 distinct business or advisor handles",
                "Shared brand palette across all pages",
                "Optional custom domain mapping support",
                "Priority onboarding support",
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#1a2023] mt-0.5 stroke-[1.8]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
