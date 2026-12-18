"use client";

import { useState } from "react";
import {
  Check,
  Clock,
  Eye,
  FileText,
  Globe,
  Layers,
  MapPin,
  Moon,
  Phone,
  Sparkles,
  Sun,
} from "lucide-react";

import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

type StudioKey = "kanso" | "maren" | "kora";
type WorkspaceTab = "sections" | "facts" | "preview";
type SectionNodeKey = "hero" | "services" | "showcase" | "faq";

interface StudioPreset {
  initials: string;
  label: string;
  slug: string;
  category: string;
  title: string;
  summary: string;
  cta: string;
  phone: string;
  hours: string;
  location: string;
  services: { name: string; desc: string; price: string }[];
  projects: { name: string; tag: string; note: string }[];
  faqs: { q: string; a: string }[];
}

const STUDIOS: Record<StudioKey, StudioPreset> = {
  kanso: {
    initials: "AK",
    label: "Interior Studio",
    slug: "atelier-kanso",
    category: "Spatial Architecture · Zurich",
    title: "Atelier Kanso",
    summary:
      "Quiet residential renovations, custom oak millwork, and private material consultation.",
    cta: "Inquire on WhatsApp",
    phone: "+41 44 580 24 10",
    hours: "Mon–Fri · 09:00–18:00",
    location: "Talstrasse 42, Zurich",
    services: [
      {
        name: "Full Residential Concept",
        desc: "Floorplan layout, stone & timber specification, lighting schedule.",
        price: "CHF 6,500",
      },
      {
        name: "Bespoke Joinery & Kitchen",
        desc: "Architectural drawings and local workshop supervision.",
        price: "Custom",
      },
      {
        name: "On-Site Spatial Walk-Through",
        desc: "90-minute private property consultation with written notes.",
        price: "CHF 480",
      },
    ],
    projects: [
      {
        name: "Seefeld Townhouse",
        tag: "2026 · Renovation",
        note: "Limestone plaster walls, smoked oak library, courtyard glazing.",
      },
      {
        name: "Villa Bellagio Loft",
        tag: "2025 · Kitchen",
        note: "Monolithic travertine island and acoustic cedar ceiling.",
      },
    ],
    faqs: [
      {
        q: "Do you take commissions outside Zurich?",
        a: "Yes—architectural direction is available across Switzerland and Northern Italy.",
      },
      {
        q: "How far ahead do renovations book?",
        a: "Full residential scopes are scheduled 6 to 8 weeks prior to site start.",
      },
    ],
  },
  maren: {
    initials: "MP",
    label: "Advisory Firm",
    slug: "maren-partner",
    category: "Strategic Finance · London",
    title: "Maren & Partner",
    summary:
      "Fractional CFO leadership, board reporting, and M&A readiness for founder-led firms.",
    cta: "Book intro call",
    phone: "+44 20 7946 0821",
    hours: "Mon–Fri · 08:30–17:30",
    location: "14 Bishopsgate, London",
    services: [
      {
        name: "Fractional CFO Retainer",
        desc: "Monthly board packs, cash-flow runway modeling, capital strategy.",
        price: "£4,200 / mo",
      },
      {
        name: "Sell-Side & Series A Data Room",
        desc: "Unit economics audit, cohort metrics, investor narrative.",
        price: "6-wk sprint",
      },
      {
        name: "Margin & Pricing Diagnostic",
        desc: "Contract-level profitability review and tier restructuring.",
        price: "£3,500",
      },
    ],
    projects: [
      {
        name: "Nordic Logistics Group",
        tag: "€18M Recap",
        note: "Structured debt-equity financing and multi-entity reporting stack.",
      },
      {
        name: "Veridian B2B Software",
        tag: "Exit Prep",
        note: "Rebuilt ARR retention cohorts ahead of strategic acquisition.",
      },
    ],
    faqs: [
      {
        q: "How soon can an engagement begin?",
        a: "Diagnostic sprints commence within 10 business days of scope alignment.",
      },
      {
        q: "Do you work alongside external accountants?",
        a: "Yes—we lead strategic finance while coordinating with your tax firm.",
      },
    ],
  },
  kora: {
    initials: "KS",
    label: "Skin Clinic",
    slug: "kora-skin",
    category: "Clinical Aesthetics · Austin",
    title: "Kora Skin Studio",
    summary:
      "Evidence-led barrier facials, dermal imaging, and physician-guided skin protocols.",
    cta: "Call studio desk",
    phone: "+1 (512) 555-0194",
    hours: "Tue–Sat · 10:00–19:00",
    location: "1108 S Congress Ave, Austin",
    services: [
      {
        name: "Comprehensive Dermal Diagnostic",
        desc: "45-minute imaging consultation + custom 90-day clinical plan.",
        price: "$190",
      },
      {
        name: "Peptide & LED Barrier Facial",
        desc: "Calming cellular repair session for reactive or post-procedure skin.",
        price: "$265",
      },
      {
        name: "Collagen Biostimulation Series",
        desc: "Three-visit physician-supervised remodeling protocol.",
        price: "$1,150",
      },
    ],
    projects: [
      {
        name: "Suite 01 · Acoustic Treatment",
        tag: "Private Room",
        note: "Daylight-calibrated diagnostic suite with medical-grade LED arrays.",
      },
      {
        name: "Compounding Dispensary",
        tag: "In-Clinic",
        note: "Small-batch ceramide and barrier recovery formulations.",
      },
    ],
    faqs: [
      {
        q: "Is an assessment required on my first visit?",
        a: "Every new client starts with a complimentary 15-minute skin consultation.",
      },
      {
        q: "What is your rescheduling window?",
        a: "Visits may be moved up to 24 hours in advance by text or phone.",
      },
    ],
  },
};

const NODE_META: {
  id: SectionNodeKey;
  eyebrow: string;
  title: string;
  layouts: string[];
}[] = [
  {
    id: "hero",
    eyebrow: "01 · FIRST IMPRESSION",
    title: "Hero & Primary CTA",
    layouts: ["Editorial Masthead", "Centered Card"],
  },
  {
    id: "services",
    eyebrow: "02 · WHAT YOU OFFER",
    title: "Services & Packages",
    layouts: ["Ruled Price List", "Tiered Cards"],
  },
  {
    id: "showcase",
    eyebrow: "03 · VISUAL PROOF",
    title: "Selected Showcase",
    layouts: ["2-Column Cards", "Index Rows"],
  },
  {
    id: "faq",
    eyebrow: "04 · CLARITY & REACH",
    title: "FAQ & Direct Contact",
    layouts: ["Compact Q&A", "2-Column Grid"],
  },
];

export function InteractiveSectionDemo() {
  const [studioKey, setStudioKey] = useState<StudioKey>("kanso");
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("sections");
  const [darkSurface, setDarkSurface] = useState(false);
  const [selectedNode, setSelectedNode] = useState<SectionNodeKey>("services");
  const [justPublished, setJustPublished] = useState(false);

  const [enabledSections, setEnabledSections] = useState<
    Record<SectionNodeKey, boolean>
  >({
    hero: true,
    services: true,
    showcase: true,
    faq: true,
  });

  const [layoutChoice, setLayoutChoice] = useState<
    Record<SectionNodeKey, number>
  >({
    hero: 0,
    services: 0,
    showcase: 0,
    faq: 0,
  });

  const studio = STUDIOS[studioKey];
  const currentMeta =
    NODE_META.find((n) => n.id === selectedNode) ?? NODE_META[1];
  const activeCount = Object.values(enabledSections).filter(Boolean).length;

  function triggerPublish() {
    setJustPublished(true);
    window.setTimeout(() => setJustPublished(false), 2200);
  }

  return (
    <div
      id="workspace"
      role="region"
      aria-label="Interactive FolioPage workspace"
      className={cn(
        "scroll-mt-24 rounded-[14px] border transition-colors duration-250 overflow-hidden shadow-[0_24px_70px_-24px_rgba(26,32,35,0.14)]",
        darkSurface
          ? "border-[#2a353b] bg-[#161c1f] text-[#f2f6f7]"
          : "border-[#d8e1e4] bg-[#fdfefc] text-[#242e34]"
      )}
    >
      {/* Top Window Header Bar */}
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 sm:px-5",
          darkSurface
            ? "border-[#263137] bg-[#13181b]"
            : "border-[#e5eaeb] bg-[#f5f7f5]"
        )}
      >
        <div className="flex items-center gap-2.5 text-xs">
          <span className="font-semibold tracking-[-0.01em]">
            Page workspace
          </span>
          <span className={darkSurface ? "text-[#7d8c93]" : "text-[#6a777e]"}>
            / {studio.label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Studio Switcher Avatars (like Alfonso's JL / MN sample workspace chips) */}
          <div className="flex items-center gap-1 mr-1">
            {(Object.keys(STUDIOS) as StudioKey[]).map((key) => {
              const active = studioKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStudioKey(key)}
                  title={`Switch sample: ${STUDIOS[key].title}`}
                  className={cn(
                    "h-6 px-2 rounded-[6px] text-[11px] font-medium transition-all",
                    active
                      ? darkSurface
                        ? "bg-[#e7ef95] text-[#161c1f]"
                        : "bg-[#1a2023] text-[#fefefb]"
                      : darkSurface
                        ? "bg-[#20292e] text-[#9aa8af] hover:text-white"
                        : "bg-[#e8ecea] text-[#5d686d] hover:text-[#1a2023]"
                  )}
                >
                  {STUDIOS[key].initials}
                </button>
              );
            })}
          </div>

          <span
            className={cn(
              "hidden sm:inline-flex items-center gap-1.5 rounded-[5px] px-2 py-0.5 text-[11px]",
              darkSurface
                ? "bg-[#20292e] text-[#9aa8af]"
                : "bg-[#e9eeec] text-[#5d686d]"
            )}
          >
            Sample workspace
          </span>

          <button
            type="button"
            onClick={() => setDarkSurface((prev) => !prev)}
            aria-label="Switch product surface theme"
            className={cn(
              "inline-flex h-7 w-7 items-center justify-center rounded-[6px] border transition-colors",
              darkSurface
                ? "border-[#2b373e] bg-[#1e262b] text-[#e7ef95]"
                : "border-[#dde3e4] bg-[#fdfefc] text-[#5d686d] hover:text-[#1a2023]"
            )}
          >
            {darkSurface ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Workspace Body: Left Sidebar + Main Canvas */}
      <div className="grid lg:grid-cols-[210px_1fr]">
        {/* Left Sidebar */}
        <aside
          className={cn(
            "border-b lg:border-b-0 lg:border-r p-3.5 sm:p-4 flex flex-col justify-between gap-4",
            darkSurface
              ? "border-[#263137] bg-[#141a1d]"
              : "border-[#e5eaeb] bg-[#f5f7f5]/80"
          )}
        >
          <div>
            <p
              className={cn(
                "px-2 text-[10px] font-semibold uppercase tracking-[0.08em]",
                darkSurface ? "text-[#77868d]" : "text-[#6a777e]"
              )}
            >
              Your page
            </p>

            <div
              role="tablist"
              aria-label="Workspace views"
              className="mt-2 grid grid-cols-3 gap-1 lg:flex lg:flex-col"
            >
              {(
                [
                  {
                    id: "sections",
                    label: "Sections",
                    icon: Layers,
                    badge: String(activeCount),
                  },
                  {
                    id: "facts",
                    label: "Form details",
                    icon: FileText,
                  },
                  {
                    id: "preview",
                    label: "Live page",
                    icon: Eye,
                  },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex min-w-0 items-center justify-center gap-1 rounded-[8px] px-1.5 py-2 text-[11px] font-medium transition-colors sm:gap-2 sm:px-2.5 sm:text-xs lg:justify-between",
                      selected
                        ? darkSurface
                          ? "bg-[#222c31] text-white"
                          : "bg-[#fefefb] text-[#1a2023] shadow-[0_1px_3px_rgba(26,32,35,0.06)] border border-[#e3e8e9]"
                        : darkSurface
                          ? "text-[#8e9da4] hover:text-white"
                          : "text-[#5d686d] hover:text-[#1a2023]"
                    )}
                  >
                    <span className="inline-flex min-w-0 items-center gap-1 sm:gap-2">
                      <Icon className="h-3.5 w-3.5 shrink-0 stroke-[1.75]" />
                      <span className="truncate">{tab.label}</span>
                    </span>
                    {"badge" in tab && tab.badge && (
                      <span
                        className={cn(
                          "rounded-[4px] px-1.5 py-0.2 text-[10px] font-semibold tabular-nums",
                          selected
                            ? "bg-[#e7ef95] text-[#1a2023]"
                            : darkSurface
                              ? "bg-[#20292e] text-[#9aa8af]"
                              : "bg-[#e7ecea] text-[#5d686d]"
                        )}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Studio Handle Footer Card */}
          <div
            className={cn(
              "hidden lg:block rounded-[10px] border p-3 text-xs",
              darkSurface
                ? "border-[#263137] bg-[#192125]"
                : "border-[#e3e8e9] bg-[#fdfefc]"
            )}
          >
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#e7ef95] text-[11px] font-semibold text-[#1a2023]">
                {studio.initials}
              </span>
              <div className="min-w-0">
                <p className="font-medium truncate">{studio.title}</p>
                <p
                  className={cn(
                    "text-[11px] truncate",
                    darkSurface ? "text-[#7d8c93]" : "text-[#6a777e]"
                  )}
                >
                  /{studio.slug}
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Workspace Stage */}
        <div className="p-4 sm:p-6 space-y-5">
          {/* Stage Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p
                className={cn(
                  "text-[10px] font-semibold uppercase tracking-[0.09em]",
                  darkSurface ? "text-[#7d8c93]" : "text-[#6a777e]"
                )}
              >
                PAGE STRUCTURE / 001
              </p>
              <h3 className="mt-0.5 break-words text-base font-medium tracking-[-0.025em] sm:text-lg">
                {studio.title} —{" "}
                <span
                  className={darkSurface ? "text-[#8e9da4]" : "text-[#6a777e]"}
                >
                  foliopage.co/{studio.slug}
                </span>
              </h3>
            </div>

            <button
              type="button"
              onClick={triggerPublish}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-xs font-medium transition-all",
                justPublished
                  ? "bg-[#e7ef95] text-[#1a2023]"
                  : darkSurface
                    ? "bg-[#f2f6f7] text-[#161c1f] hover:bg-white"
                    : "bg-[#202b32] text-[#f2f7f8] hover:bg-[#1a2023]"
              )}
            >
              {justPublished ? (
                <>
                  <Check className="h-3.5 w-3.5 stroke-[2.2]" />
                  Live at /{studio.slug}
                </>
              ) : (
                <>
                  <Sparkles className="h-3 w-3" />
                  Publish preview
                </>
              )}
            </button>
          </div>

          {activeTab === "sections" && (
            <>
              {/* Horizontal Connected Section Nodes (Alfonso workflow node style) */}
              <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
                {NODE_META.map((node) => {
                  const isSelected = selectedNode === node.id;
                  const isEnabled = enabledSections[node.id];
                  const currentLayoutName =
                    node.layouts[layoutChoice[node.id]] ?? node.layouts[0];

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNode(node.id)}
                      aria-pressed={isSelected}
                      className={cn(
                        "text-left rounded-[10px] border p-3.5 transition-all",
                        isSelected
                          ? darkSurface
                            ? "border-[#7fb8e6]/60 bg-[#1e2b34]"
                            : "border-[#b4d6ef] bg-[#daecf8]/70"
                          : darkSurface
                            ? "border-[#263137] bg-[#1a2226] hover:border-[#37464e]"
                            : "border-[#e5eaeb] bg-[#fdfefc] hover:bg-[#f7f9f8]"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "text-[9.5px] font-semibold uppercase tracking-[0.08em]",
                            darkSurface ? "text-[#8e9da4]" : "text-[#6a777e]"
                          )}
                        >
                          {node.eyebrow}
                        </span>
                        <span
                          className={cn(
                            "h-2 w-2 rounded-full",
                            isEnabled
                              ? darkSurface
                                ? "bg-[#e7ef95]"
                                : "bg-[#315a41]"
                              : "bg-[#9aa5aa]/40"
                          )}
                        />
                      </div>
                      <p className="mt-1.5 text-[13px] font-medium tracking-[-0.015em]">
                        {node.title}
                      </p>
                      <p
                        className={cn(
                          "mt-1 text-[11px]",
                          darkSurface ? "text-[#8e9da4]" : "text-[#6a777e]"
                        )}
                      >
                        {isEnabled ? currentLayoutName : "Hidden on page"}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Lower Split: Selected Section Inspector (Left) + Live Mini Page Output (Right) */}
              <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
                {/* Section Inspector Card */}
                <div
                  className={cn(
                    "rounded-[12px] border p-4 sm:p-5 flex flex-col justify-between gap-4",
                    darkSurface
                      ? "border-[#263137] bg-[#192125]"
                      : "border-[#e5eaeb] bg-[#f7f9f7]"
                  )}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span
                          className={cn(
                            "text-[10px] font-semibold uppercase tracking-[0.08em]",
                            darkSurface ? "text-[#8e9da4]" : "text-[#6a777e]"
                          )}
                        >
                          SECTION SETTINGS
                        </span>
                        <h4 className="mt-0.5 text-[15px] font-medium tracking-[-0.02em]">
                          {currentMeta.title}
                        </h4>
                      </div>

                      {selectedNode !== "hero" ? (
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] opacity-75">
                            {enabledSections[selectedNode] ? "Shown" : "Hidden"}
                          </span>
                          <Switch
                            checked={enabledSections[selectedNode]}
                            onCheckedChange={(checked) =>
                              setEnabledSections((prev) => ({
                                ...prev,
                                [selectedNode]: checked,
                              }))
                            }
                            aria-label={`Toggle ${currentMeta.title}`}
                          />
                        </div>
                      ) : (
                        <span className="rounded-[4px] bg-[#e7ef95] px-2 py-0.5 text-[10px] font-semibold text-[#1a2023]">
                          Always on
                        </span>
                      )}
                    </div>

                    <div className="space-y-2">
                      <p
                        className={cn(
                          "text-xs",
                          darkSurface ? "text-[#9aa8af]" : "text-[#5d686d]"
                        )}
                      >
                        Choose a layout template for this section. Your typed
                        information stays intact when switching.
                      </p>
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {currentMeta.layouts.map((layoutName, idx) => {
                          const active = layoutChoice[selectedNode] === idx;
                          return (
                            <button
                              key={layoutName}
                              type="button"
                              disabled={!enabledSections[selectedNode]}
                              onClick={() =>
                                setLayoutChoice((prev) => ({
                                  ...prev,
                                  [selectedNode]: idx,
                                }))
                              }
                              className={cn(
                                "rounded-[8px] border px-3 py-2 text-left text-xs font-medium transition-all disabled:opacity-40",
                                active
                                  ? darkSurface
                                    ? "border-[#e7ef95] bg-[#e7ef95]/12 text-white"
                                    : "border-[#1a2023] bg-[#fefefb] text-[#1a2023] shadow-2xs"
                                  : darkSurface
                                    ? "border-[#2a363c] bg-[#141a1d] text-[#8e9da4]"
                                    : "border-[#dde3e4] bg-[#fdfefc] text-[#5d686d] hover:text-[#1a2023]"
                              )}
                            >
                              <span className="block text-[10px] opacity-65">
                                Template 0{idx + 1}
                              </span>
                              <span className="mt-0.5 block">{layoutName}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "flex items-center justify-between border-t pt-3 text-[11px]",
                      darkSurface
                        ? "border-[#263137] text-[#8e9da4]"
                        : "border-[#e2e7e8] text-[#6a777e]"
                    )}
                  >
                    <span>Zero visual editor required</span>
                    <span className="font-medium">100% responsive</span>
                  </div>
                </div>

                {/* Live Rendered Output Card */}
                <div
                  className={cn(
                    "rounded-[12px] border p-4 sm:p-5 space-y-4",
                    darkSurface
                      ? "border-[#263137] bg-[#13181b]"
                      : "border-[#e5eaeb] bg-[#fefefb]"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 border-b pb-3 border-inherit">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                      <Globe className="h-3.5 w-3.5 opacity-70" />
                      foliopage.co/{studio.slug}
                    </span>
                    <span className="rounded-[4px] bg-[#e7ef95] px-2 py-0.5 text-[10px] font-semibold text-[#1a2023]">
                      Live preview
                    </span>
                  </div>

                  {/* Hero Preview */}
                  <div
                    className={cn(
                      "pb-3.5 border-b border-inherit",
                      layoutChoice.hero === 1 && "text-center"
                    )}
                  >
                    <p className="text-[10.5px] uppercase tracking-[0.07em] opacity-65">
                      {studio.category}
                    </p>
                    <div
                      className={cn(
                        "mt-1 flex flex-wrap items-baseline justify-between gap-2",
                        layoutChoice.hero === 1 && "flex-col items-center"
                      )}
                    >
                      <h5 className="text-lg font-medium tracking-[-0.03em]">
                        {studio.title}
                      </h5>
                      <span
                        className={cn(
                          "rounded-[6px] px-2.5 py-1 text-[11px] font-medium",
                          darkSurface
                            ? "bg-[#e7ef95] text-[#161c1f]"
                            : "bg-[#1a2023] text-[#fefefb]"
                        )}
                      >
                        {studio.cta}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs opacity-75 leading-relaxed">
                      {studio.summary}
                    </p>
                  </div>

                  {/* Services Preview */}
                  {enabledSections.services && (
                    <div className="space-y-2">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.08em] opacity-60">
                        Services
                      </p>
                      {layoutChoice.services === 0 ? (
                        <div className="divide-y divide-inherit">
                          {studio.services.slice(0, 2).map((s) => (
                            <div
                              key={s.name}
                              className="py-2 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3 text-xs"
                            >
                              <div>
                                <p className="font-medium">{s.name}</p>
                                <p className="text-[11px] opacity-70">
                                  {s.desc}
                                </p>
                              </div>
                              <span className="font-mono text-[11px] shrink-0">
                                {s.price}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="grid sm:grid-cols-2 gap-2">
                          {studio.services.slice(0, 2).map((s) => (
                            <div
                              key={s.name}
                              className={cn(
                                "rounded-[8px] border p-2.5 text-xs",
                                darkSurface
                                  ? "border-[#263137] bg-[#192125]"
                                  : "border-[#e5eaeb] bg-[#f8faf8]"
                              )}
                            >
                              <p className="font-medium">{s.name}</p>
                              <p className="mt-1 font-mono text-[11px] opacity-80">
                                {s.price}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Showcase Preview */}
                  {enabledSections.showcase && (
                    <div className="space-y-2">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.08em] opacity-60">
                        Showcase
                      </p>
                      <div
                        className={cn(
                          layoutChoice.showcase === 0
                            ? "grid sm:grid-cols-2 gap-2"
                            : "space-y-1.5"
                        )}
                      >
                        {studio.projects.map((p) => (
                          <div
                            key={p.name}
                            className={cn(
                              "rounded-[8px] border p-2.5 text-xs",
                              darkSurface
                                ? "border-[#263137] bg-[#192125]"
                                : "border-[#e5eaeb] bg-[#f8faf8]"
                            )}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-medium">{p.name}</span>
                              <span className="text-[10px] opacity-65">
                                {p.tag}
                              </span>
                            </div>
                            <p className="mt-1 text-[11px] opacity-70">
                              {p.note}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* FAQ & Contact Preview */}
                  {enabledSections.faq && (
                    <div
                      className={cn(
                        "rounded-[8px] p-2.5 text-[11px] flex flex-wrap items-center justify-between gap-2",
                        darkSurface ? "bg-[#1a2328]" : "bg-[#eff4f5]"
                      )}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3 w-3 opacity-70" />
                        {studio.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="h-3 w-3 opacity-70" />
                        {studio.phone}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === "facts" && (
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Business name", value: studio.title },
                { label: "Page URL", value: `foliopage.co/${studio.slug}` },
                { label: "Category & city", value: studio.category },
                { label: "Primary CTA button", value: studio.cta },
                { label: "Direct phone / WhatsApp", value: studio.phone },
                { label: "Opening hours", value: studio.hours },
              ].map((field) => (
                <div
                  key={field.label}
                  className={cn(
                    "rounded-[10px] border p-3.5",
                    darkSurface
                      ? "border-[#263137] bg-[#192125]"
                      : "border-[#e5eaeb] bg-[#f7f9f7]"
                  )}
                >
                  <p className="text-[11px] opacity-65">{field.label}</p>
                  <p className="mt-1 text-sm font-medium">{field.value}</p>
                </div>
              ))}
              <p className="sm:col-span-2 text-xs opacity-70">
                Plain structured inputs—update prices, hours, or services from
                your phone in seconds without touching layout controls.
              </p>
            </div>
          )}

          {activeTab === "preview" && (
            <div
              className={cn(
                "rounded-[12px] border p-5 sm:p-7 space-y-5",
                darkSurface
                  ? "border-[#263137] bg-[#13181b]"
                  : "border-[#e5eaeb] bg-[#fefefb]"
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-inherit pb-5">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.08em] opacity-65">
                    {studio.category}
                  </span>
                  <h4 className="mt-1 text-2xl font-medium tracking-[-0.03em]">
                    {studio.title}
                  </h4>
                  <p className="mt-1.5 max-w-xl text-sm opacity-75">
                    {studio.summary}
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-[8px] px-4 py-2 text-xs font-medium",
                    darkSurface
                      ? "bg-[#e7ef95] text-[#161c1f]"
                      : "bg-[#1a2023] text-[#fefefb]"
                  )}
                >
                  {studio.cta}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {studio.services.map((s) => (
                  <div
                    key={s.name}
                    className={cn(
                      "rounded-[10px] border p-3.5 text-xs flex flex-col justify-between",
                      darkSurface
                        ? "border-[#263137] bg-[#192125]"
                        : "border-[#e5eaeb] bg-[#f8faf8]"
                    )}
                  >
                    <div>
                      <p className="font-medium text-[13px]">{s.name}</p>
                      <p className="mt-1 opacity-70 leading-relaxed">{s.desc}</p>
                    </div>
                    <p className="mt-3 pt-2 border-t border-inherit font-mono">
                      {s.price}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {studio.faqs.map((f) => (
                  <div
                    key={f.q}
                    className={cn(
                      "rounded-[10px] border p-3.5 text-xs",
                      darkSurface
                        ? "border-[#263137] bg-[#192125]"
                        : "border-[#e5eaeb] bg-[#f8faf8]"
                    )}
                  >
                    <p className="font-medium">{f.q}</p>
                    <p className="mt-1 opacity-75 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs opacity-75">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {studio.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {studio.hours}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Phone className="h-3.5 w-3.5" />
                  {studio.phone}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
