"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { PAGE_THEMES, type PageThemeTokens } from "@/lib/pages/themes";
import { normalizeSectionOrder } from "@/lib/pages/defaults";
import type { SavePageInput, SectionId } from "@/lib/pages/schema";
import { cn } from "@/lib/utils";

interface BusinessPageRendererProps {
  page: SavePageInput;
  previewMode?: boolean;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

function cleanPhoneDigits(raw: string): string {
  return raw.replace(/[^0-9+]/g, "");
}

function buildPrimaryHref(page: SavePageInput): string {
  const hero = page.sections.hero.data;
  const contact = page.sections.contact.data;

  if (hero.primaryCtaType === "url" && hero.primaryCtaUrl.trim()) {
    const u = hero.primaryCtaUrl.trim();
    return u.startsWith("http://") || u.startsWith("https://")
      ? u
      : `https://${u}`;
  }
  if (hero.primaryCtaType === "whatsapp") {
    const digits = (contact.whatsapp || contact.phone).replace(/[^0-9]/g, "");
    if (digits) {
      return `https://wa.me/${digits}`;
    }
  }
  if (hero.primaryCtaType === "phone" && contact.phone.trim()) {
    return `tel:${cleanPhoneDigits(contact.phone)}`;
  }
  if (hero.primaryCtaType === "email" && contact.email.trim()) {
    return `mailto:${contact.email.trim()}`;
  }
  if (page.sections.contact.enabled) {
    return "#section-contact";
  }
  if (contact.email.trim()) {
    return `mailto:${contact.email.trim()}`;
  }
  return "#top";
}

const SECTION_NAV_LABELS: Record<Exclude<SectionId, "hero">, string> = {
  about: "About",
  services: "Services",
  showcase: "Work",
  process: "Process",
  testimonials: "Reviews",
  faq: "FAQ",
  contact: "Contact",
};

function SectionHeader({
  indexNumber,
  eyebrow,
  heading,
  subheading,
  theme,
  centered = false,
}: {
  indexNumber: string;
  eyebrow: string;
  heading?: string;
  subheading?: string;
  theme: PageThemeTokens;
  centered?: boolean;
}) {
  return (
    <div className={cn("mb-9 @md:mb-11", centered && "mx-auto max-w-2xl text-center")}>
      <div
        className={cn(
          "inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.09em]",
          centered && "justify-center"
        )}
        style={{ color: theme.mutedText }}
      >
        <span
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: theme.pageText }}
        />
        <span className="font-mono">{indexNumber}</span>
        <span>/</span>
        <span>{eyebrow || "SECTION"}</span>
      </div>

      {heading && (
        <h2
          className="mt-3 text-[26px] @sm:text-[32px] @lg:text-[40px] font-medium tracking-[-0.045em] leading-[1.08]"
          style={{ color: theme.pageText }}
        >
          {heading}
        </h2>
      )}

      {subheading && (
        <p
          className={cn(
            "mt-3 max-w-xl text-[14.5px] leading-[1.6]",
            centered && "mx-auto"
          )}
          style={{ color: theme.mutedText }}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}

export function BusinessPageRenderer({
  page,
  previewMode = false,
}: BusinessPageRendererProps) {
  const theme = PAGE_THEMES[page.theme] ?? PAGE_THEMES.sky;
  const orderedIds = normalizeSectionOrder(page.sectionOrder);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    page.sections.faq.data.items[0]?.id ?? null
  );

  const enabledNonHeroIds = orderedIds.filter(
    (id): id is Exclude<SectionId, "hero"> =>
      id !== "hero" && Boolean(page.sections[id]?.enabled)
  );

  const primaryHref = buildPrimaryHref(page);
  const secondaryTarget = page.sections.services.enabled
    ? "#section-services"
    : enabledNonHeroIds[0]
      ? `#section-${enabledNonHeroIds[0]}`
      : "#top";

  const initials = getInitials(page.businessName);
  const hero = page.sections.hero;
  const contact = page.sections.contact.data;

  const whatsappDigits = (contact.whatsapp || contact.phone).replace(
    /[^0-9]/g,
    ""
  );
  const whatsappUrl = whatsappDigits ? `https://wa.me/${whatsappDigits}` : "";
  const mapLink =
    contact.mapUrl.trim() ||
    (contact.address.trim()
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          contact.address.trim()
        )}`
      : "");

  return (
    <div
      id="top"
      className="@container min-h-full font-sans antialiased transition-colors duration-200"
      style={{
        backgroundColor: theme.pageBg,
        color: theme.pageText,
      }}
    >
      {/* UNIFIED STICKY BUSINESS HEADER */}
      <header
        className="sticky top-0 z-20 backdrop-blur-md transition-colors"
        style={{
          backgroundColor:
            theme.key === "slate"
              ? "rgba(18, 23, 26, 0.88)"
              : "rgba(249, 250, 247, 0.86)",
          borderBottom: `1px solid ${theme.border}`,
        }}
      >
        <div className="mx-auto flex h-15 max-w-[1040px] items-center justify-between gap-4 px-5 @sm:px-8">
          <a
            href="#top"
            className="inline-flex min-w-0 items-center gap-2.5"
          >
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] text-[11px] font-semibold tracking-tight"
              style={{
                backgroundColor: theme.badgeBg,
                color: theme.badgeText,
              }}
            >
              {initials}
            </span>
            <span className="truncate text-[15px] font-semibold tracking-[-0.03em]">
              {page.businessName}
            </span>
          </a>

          {enabledNonHeroIds.length > 0 && (
            <nav
              aria-label="Page sections"
              className="hidden @md:flex items-center gap-5 text-[13px] font-medium"
              style={{ color: theme.mutedText }}
            >
              {enabledNonHeroIds.slice(0, 5).map((id) => (
                <a
                  key={id}
                  href={`#section-${id}`}
                  className="hover:opacity-100 opacity-85 transition-opacity"
                  style={{ color: theme.pageText }}
                >
                  {SECTION_NAV_LABELS[id]}
                </a>
              ))}
            </nav>
          )}

          {hero.data.primaryCtaLabel.trim() && (
            <a
              href={primaryHref}
              target={primaryHref.startsWith("http") ? "_blank" : undefined}
              rel={
                primaryHref.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              onClick={
                previewMode && primaryHref.startsWith("#")
                  ? undefined
                  : undefined
              }
              className="inline-flex shrink-0 items-center gap-1.5 rounded-[8px] px-3.5 py-1.5 text-[12.5px] font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: theme.primaryBtnBg,
                color: theme.primaryBtnText,
              }}
            >
              <span>{hero.data.primaryCtaLabel}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </header>

      {/* 00 · HERO SECTION (3 Cohesive Layout Designs) */}
      <section
        style={{
          ...theme.heroWashStyle,
          borderBottom: `1px solid ${theme.border}`,
        }}
      >
        <div className="mx-auto max-w-[1040px] px-5 py-14 @sm:px-8 @sm:py-20 @lg:py-24">
          {hero.layout === "editorial" && (
            <div className="grid gap-8 @lg:grid-cols-[1.2fr_0.8fr] @lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {page.category && (
                    <span
                      className="text-[11px] font-semibold uppercase tracking-[0.09em]"
                      style={{ color: theme.mutedText }}
                    >
                      {page.category}
                    </span>
                  )}
                  {hero.data.badge && (
                    <span
                      className="inline-flex items-center gap-1.5 rounded-[5px] px-2 py-0.5 text-[10.5px] font-semibold"
                      style={{
                        backgroundColor: theme.badgeBg,
                        color: theme.badgeText,
                      }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {hero.data.badge}
                    </span>
                  )}
                </div>

                <h1 className="mt-4 text-[32px] @sm:text-[44px] @lg:text-[54px] font-medium tracking-[-0.052em] leading-[1.04]">
                  {hero.data.headline}
                </h1>

                {hero.data.subheadline && (
                  <p
                    className="mt-4 max-w-xl text-[15px] @sm:text-[16.5px] leading-[1.6]"
                    style={{ color: theme.mutedText }}
                  >
                    {hero.data.subheadline}
                  </p>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {hero.data.primaryCtaLabel && (
                    <a
                      href={primaryHref}
                      target={
                        primaryHref.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        primaryHref.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex h-11 items-center gap-2 rounded-[8px] px-5 text-[13.5px] font-medium transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: theme.primaryBtnBg,
                        color: theme.primaryBtnText,
                      }}
                    >
                      <span>{hero.data.primaryCtaLabel}</span>
                      <ChevronRight className="h-4 w-4" />
                    </a>
                  )}

                  {hero.data.secondaryCtaLabel && (
                    <a
                      href={secondaryTarget}
                      className="inline-flex h-11 items-center gap-1.5 rounded-[8px] px-4 text-[13.5px] font-medium transition-opacity hover:opacity-80"
                      style={{
                        backgroundColor: theme.secondaryBtnBg,
                        color: theme.secondaryBtnText,
                        border: `1px solid ${theme.border}`,
                      }}
                    >
                      <span>{hero.data.secondaryCtaLabel}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Structured Studio Brief Card */}
              <div
                className="rounded-[14px] p-5 @sm:p-6 space-y-4 shadow-[0_18px_45px_-28px_rgba(26,32,35,0.16)]"
                style={{
                  backgroundColor: theme.cardBg,
                  border: `1px solid ${theme.border}`,
                }}
              >
                {hero.data.coverImageUrl.trim() ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={hero.data.coverImageUrl}
                    alt={page.businessName}
                    className="h-44 w-full rounded-[10px] object-cover"
                    style={{ border: `1px solid ${theme.border}` }}
                  />
                ) : (
                  <div
                    className="flex h-32 items-end justify-between rounded-[10px] p-4"
                    style={{
                      background: theme.placeholderVisualBg,
                      border: `1px solid ${theme.border}`,
                    }}
                  >
                    <div>
                      <p
                        className="font-mono text-[10px] uppercase tracking-[0.09em]"
                        style={{ color: theme.mutedText }}
                      >
                        PRACTICE BRIEF
                      </p>
                      <p className="mt-0.5 text-base font-medium tracking-[-0.02em]">
                        {page.businessName}
                      </p>
                    </div>
                    <span
                      className="rounded-[5px] px-2 py-0.5 font-mono text-[10px] font-semibold"
                      style={{
                        backgroundColor: theme.badgeBg,
                        color: theme.badgeText,
                      }}
                    >
                      /{page.slug}
                    </span>
                  </div>
                )}

                {page.tagline && (
                  <p
                    className="text-[13px] leading-relaxed"
                    style={{ color: theme.mutedText }}
                  >
                    {page.tagline}
                  </p>
                )}

                {hero.data.highlights.filter(Boolean).length > 0 && (
                  <ul
                    className="space-y-2 pt-3 text-[12.5px]"
                    style={{ borderTop: `1px solid ${theme.border}` }}
                  >
                    {hero.data.highlights
                      .filter(Boolean)
                      .map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 shrink-0 opacity-80" />
                          <span>{item}</span>
                        </li>
                      ))}
                  </ul>
                )}

                {(contact.address || contact.phone) && (
                  <div
                    className="flex flex-wrap items-center justify-between gap-2 pt-3 text-[11.5px]"
                    style={{
                      borderTop: `1px solid ${theme.border}`,
                      color: theme.mutedText,
                    }}
                  >
                    {contact.address && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate max-w-[180px]">
                          {contact.address}
                        </span>
                      </span>
                    )}
                    {contact.phone && (
                      <span className="font-mono">{contact.phone}</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {hero.layout === "centered" && (
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-2">
                {hero.data.badge && (
                  <span
                    className="rounded-[5px] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{
                      backgroundColor: theme.badgeBg,
                      color: theme.badgeText,
                    }}
                  >
                    {hero.data.badge}
                  </span>
                )}
                {page.category && (
                  <span
                    className="text-xs font-medium"
                    style={{ color: theme.mutedText }}
                  >
                    {page.category}
                  </span>
                )}
              </div>

              <h1 className="mt-5 text-[34px] @sm:text-[50px] @lg:text-[62px] font-medium tracking-[-0.055em] leading-[1.01]">
                {hero.data.headline}
              </h1>

              {hero.data.subheadline && (
                <p
                  className="mx-auto mt-5 max-w-xl text-[15.5px] @sm:text-[17px] leading-[1.6]"
                  style={{ color: theme.mutedText }}
                >
                  {hero.data.subheadline}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {hero.data.primaryCtaLabel && (
                  <a
                    href={primaryHref}
                    target={
                      primaryHref.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      primaryHref.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex h-11 items-center gap-2 rounded-[8px] px-5 text-[13.5px] font-medium transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: theme.primaryBtnBg,
                      color: theme.primaryBtnText,
                    }}
                  >
                    <span>{hero.data.primaryCtaLabel}</span>
                    <ChevronRight className="h-4 w-4" />
                  </a>
                )}

                {hero.data.secondaryCtaLabel && (
                  <a
                    href={secondaryTarget}
                    className="inline-flex h-11 items-center gap-1.5 rounded-[8px] px-4 text-[13.5px] font-medium"
                    style={{
                      backgroundColor: theme.secondaryBtnBg,
                      color: theme.secondaryBtnText,
                      border: `1px solid ${theme.border}`,
                    }}
                  >
                    <span>{hero.data.secondaryCtaLabel}</span>
                  </a>
                )}
              </div>

              {hero.data.coverImageUrl.trim() && (
                <div className="mt-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={hero.data.coverImageUrl}
                    alt={page.businessName}
                    className="mx-auto max-h-[360px] w-full rounded-[14px] object-cover"
                    style={{ border: `1px solid ${theme.border}` }}
                  />
                </div>
              )}

              {hero.data.highlights.filter(Boolean).length > 0 && (
                <div
                  className="mt-10 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-[10px] px-5 py-3 text-xs font-medium"
                  style={{
                    backgroundColor: theme.cardBg,
                    border: `1px solid ${theme.border}`,
                  }}
                >
                  {hero.data.highlights
                    .filter(Boolean)
                    .map((item, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 opacity-75" />
                        {item}
                      </span>
                    ))}
                </div>
              )}
            </div>
          )}

          {hero.layout === "minimal" && (
            <div
              className="rounded-[16px] p-6 @sm:p-10 space-y-7"
              style={{
                backgroundColor: theme.cardBg,
                border: `1px solid ${theme.border}`,
              }}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-4 pb-6"
                style={{ borderBottom: `1px solid ${theme.border}` }}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-[10px] text-sm font-semibold"
                    style={{
                      backgroundColor: theme.badgeBg,
                      color: theme.badgeText,
                    }}
                  >
                    {initials}
                  </span>
                  <div>
                    <p className="text-lg font-semibold tracking-[-0.025em]">
                      {page.businessName}
                    </p>
                    {page.category && (
                      <p
                        className="text-xs"
                        style={{ color: theme.mutedText }}
                      >
                        {page.category}
                      </p>
                    )}
                  </div>
                </div>

                {hero.data.badge && (
                  <span
                    className="rounded-[6px] px-2.5 py-1 text-[11px] font-semibold"
                    style={{
                      backgroundColor: theme.tintedBg,
                      border: `1px solid ${theme.border}`,
                    }}
                  >
                    {hero.data.badge}
                  </span>
                )}
              </div>

              <div className="grid gap-6 @lg:grid-cols-[1.3fr_0.7fr] @lg:items-end">
                <div>
                  <h1 className="text-[28px] @sm:text-[38px] @lg:text-[44px] font-medium tracking-[-0.048em] leading-[1.06]">
                    {hero.data.headline}
                  </h1>
                  {hero.data.subheadline && (
                    <p
                      className="mt-3.5 max-w-2xl text-[15px] leading-[1.6]"
                      style={{ color: theme.mutedText }}
                    >
                      {hero.data.subheadline}
                    </p>
                  )}
                </div>

                <div className="flex flex-col @sm:flex-row @lg:flex-col gap-2.5 @lg:items-stretch">
                  {hero.data.primaryCtaLabel && (
                    <a
                      href={primaryHref}
                      target={
                        primaryHref.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        primaryHref.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-[8px] px-5 text-[13.5px] font-medium"
                      style={{
                        backgroundColor: theme.primaryBtnBg,
                        color: theme.primaryBtnText,
                      }}
                    >
                      <span>{hero.data.primaryCtaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {hero.data.secondaryCtaLabel && (
                    <a
                      href={secondaryTarget}
                      className="inline-flex h-10.5 items-center justify-center rounded-[8px] px-4 text-[13px] font-medium"
                      style={{
                        backgroundColor: theme.tintedBg,
                        color: theme.pageText,
                        border: `1px solid ${theme.border}`,
                      }}
                    >
                      {hero.data.secondaryCtaLabel}
                    </a>
                  )}
                </div>
              </div>

              {hero.data.highlights.filter(Boolean).length > 0 && (
                <div
                  className="grid gap-3 pt-5 @sm:grid-cols-3"
                  style={{ borderTop: `1px solid ${theme.border}` }}
                >
                  {hero.data.highlights
                    .filter(Boolean)
                    .map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs font-medium"
                      >
                        <span
                          className="font-mono text-[10.5px]"
                          style={{ color: theme.mutedText }}
                        >
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* DYNAMIC ORDERED & COHESIVELY NUMBERED SECTIONS */}
      {enabledNonHeroIds.map((sectionId, idx) => {
        const indexNumber = String(idx + 1).padStart(2, "0");
        const useTintedGround = idx % 2 === 1;
        const sectionBg = useTintedGround ? theme.tintedBg : theme.pageBg;

        // ABOUT & CREDENTIALS
        if (sectionId === "about") {
          const about = page.sections.about;
          return (
            <section
              key="about"
              id="section-about"
              className="scroll-mt-16"
              style={{
                backgroundColor: sectionBg,
                borderBottom: `1px solid ${theme.border}`,
              }}
            >
              <div className="mx-auto max-w-[1040px] px-5 py-14 @sm:px-8 @sm:py-20">
                {about.layout === "split" && (
                  <div className="grid gap-8 @lg:grid-cols-[1.1fr_0.9fr] @lg:items-start">
                    <div>
                      <SectionHeader
                        indexNumber={indexNumber}
                        eyebrow={about.data.eyebrow}
                        heading={about.data.heading}
                        theme={theme}
                      />
                      {about.data.body && (
                        <p
                          className="text-[15px] leading-[1.68] whitespace-pre-line"
                          style={{ color: theme.mutedText }}
                        >
                          {about.data.body}
                        </p>
                      )}
                      {about.data.founderName && (
                        <div className="mt-6 flex items-center gap-3">
                          <span
                            className="flex h-8 w-8 items-center justify-center rounded-[7px] text-xs font-semibold"
                            style={{
                              backgroundColor: theme.badgeBg,
                              color: theme.badgeText,
                            }}
                          >
                            {getInitials(about.data.founderName)}
                          </span>
                          <div>
                            <p className="text-[13.5px] font-medium">
                              {about.data.founderName}
                            </p>
                            {about.data.founderRole && (
                              <p
                                className="text-xs"
                                style={{ color: theme.mutedText }}
                              >
                                {about.data.founderRole}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {about.data.credentials.length > 0 && (
                      <div className="grid gap-3 @sm:grid-cols-2 @lg:grid-cols-1">
                        {about.data.credentials.map((cred) => (
                          <div
                            key={cred.id}
                            className="rounded-[14px] p-5"
                            style={{
                              backgroundColor: theme.cardBg,
                              border: `1px solid ${theme.border}`,
                            }}
                          >
                            <div className="flex items-baseline justify-between gap-3">
                              <span className="text-2xl @sm:text-3xl font-medium tracking-[-0.04em]">
                                {cred.value}
                              </span>
                              <span
                                className="text-xs font-medium"
                                style={{ color: theme.pageText }}
                              >
                                {cred.label}
                              </span>
                            </div>
                            {cred.detail && (
                              <p
                                className="mt-2 text-xs leading-relaxed"
                                style={{ color: theme.mutedText }}
                              >
                                {cred.detail}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {about.layout === "pillars" && (
                  <div>
                    <SectionHeader
                      indexNumber={indexNumber}
                      eyebrow={about.data.eyebrow}
                      heading={about.data.heading}
                      subheading={about.data.body}
                      theme={theme}
                    />
                    {about.data.credentials.length > 0 && (
                      <div className="grid gap-4 @md:grid-cols-3">
                        {about.data.credentials.map((cred, i) => (
                          <div
                            key={cred.id}
                            className="rounded-[14px] p-6 flex flex-col justify-between gap-4"
                            style={{
                              backgroundColor: theme.cardBg,
                              border: `1px solid ${theme.border}`,
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <span
                                className="font-mono text-[11px]"
                                style={{ color: theme.mutedText }}
                              >
                                0{i + 1}
                              </span>
                              <span
                                className="rounded-[5px] px-2 py-0.5 font-mono text-xs font-semibold"
                                style={{
                                  backgroundColor: theme.badgeBg,
                                  color: theme.badgeText,
                                }}
                              >
                                {cred.value}
                              </span>
                            </div>
                            <div>
                              <h3 className="text-lg font-medium tracking-[-0.025em]">
                                {cred.label}
                              </h3>
                              {cred.detail && (
                                <p
                                  className="mt-1.5 text-[13px] leading-relaxed"
                                  style={{ color: theme.mutedText }}
                                >
                                  {cred.detail}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {about.layout === "founder" && (
                  <div
                    className="rounded-[16px] p-6 @sm:p-10"
                    style={{
                      backgroundColor: theme.cardBg,
                      border: `1px solid ${theme.border}`,
                    }}
                  >
                    <SectionHeader
                      indexNumber={indexNumber}
                      eyebrow={about.data.eyebrow}
                      theme={theme}
                    />
                    {about.data.heading && (
                      <blockquote className="text-[22px] @sm:text-[30px] font-medium tracking-[-0.04em] leading-[1.18]">
                        &ldquo;{about.data.heading}&rdquo;
                      </blockquote>
                    )}
                    {about.data.body && (
                      <p
                        className="mt-4 max-w-3xl text-[15px] leading-[1.65]"
                        style={{ color: theme.mutedText }}
                      >
                        {about.data.body}
                      </p>
                    )}

                    <div
                      className="mt-7 pt-6 flex flex-wrap items-center justify-between gap-4"
                      style={{ borderTop: `1px solid ${theme.border}` }}
                    >
                      <div>
                        <p className="text-sm font-semibold">
                          {about.data.founderName || page.businessName}
                        </p>
                        {about.data.founderRole && (
                          <p
                            className="text-xs"
                            style={{ color: theme.mutedText }}
                          >
                            {about.data.founderRole}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {about.data.credentials.map((cred) => (
                          <span
                            key={cred.id}
                            className="rounded-[7px] px-3 py-1 text-xs font-medium"
                            style={{
                              backgroundColor: theme.tintedBg,
                              border: `1px solid ${theme.border}`,
                            }}
                          >
                            <strong>{cred.value}</strong> · {cred.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        }

        // SERVICES & OFFERINGS
        if (sectionId === "services") {
          const services = page.sections.services;
          return (
            <section
              key="services"
              id="section-services"
              className="scroll-mt-16"
              style={{
                backgroundColor: sectionBg,
                borderBottom: `1px solid ${theme.border}`,
              }}
            >
              <div className="mx-auto max-w-[1040px] px-5 py-14 @sm:px-8 @sm:py-20">
                <SectionHeader
                  indexNumber={indexNumber}
                  eyebrow={services.data.eyebrow}
                  heading={services.data.heading}
                  subheading={services.data.subheading}
                  theme={theme}
                />

                {services.layout === "list" && (
                  <div
                    className="rounded-[14px] overflow-hidden"
                    style={{
                      backgroundColor: theme.cardBg,
                      border: `1px solid ${theme.border}`,
                    }}
                  >
                    {services.data.items.map((item, i) => (
                      <div
                        key={item.id}
                        className="flex flex-col @sm:flex-row @sm:items-center justify-between gap-3 p-5 @sm:px-6"
                        style={{
                          borderTop:
                            i === 0 ? "none" : `1px solid ${theme.border}`,
                        }}
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <span
                            className="font-mono text-xs pt-0.5 shrink-0"
                            style={{ color: theme.mutedText }}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-[16px] font-medium tracking-[-0.02em]">
                                {item.title}
                              </h3>
                              {item.tag && (
                                <span
                                  className="rounded-[5px] px-2 py-0.5 text-[10.5px] font-semibold"
                                  style={
                                    item.featured
                                      ? {
                                          backgroundColor: theme.badgeBg,
                                          color: theme.badgeText,
                                        }
                                      : {
                                          backgroundColor: theme.tintedBg,
                                          color: theme.mutedText,
                                        }
                                  }
                                >
                                  {item.tag}
                                </span>
                              )}
                            </div>
                            {item.description && (
                              <p
                                className="mt-1 text-[13.5px] leading-relaxed max-w-2xl"
                                style={{ color: theme.mutedText }}
                              >
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>

                        {item.price && (
                          <div className="pl-7 @sm:pl-4 shrink-0 font-mono text-sm font-medium">
                            {item.price}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {services.layout === "cards" && (
                  <div className="grid gap-4 @md:grid-cols-3">
                    {services.data.items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-[14px] p-6 flex flex-col justify-between gap-5"
                        style={{
                          backgroundColor: theme.cardBg,
                          border: item.featured
                            ? `1.5px solid ${theme.strongBorder}`
                            : `1px solid ${theme.border}`,
                        }}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            {item.tag ? (
                              <span
                                className="rounded-[5px] px-2 py-0.5 text-[10.5px] font-semibold"
                                style={
                                  item.featured
                                    ? {
                                        backgroundColor: theme.badgeBg,
                                        color: theme.badgeText,
                                      }
                                    : {
                                        backgroundColor: theme.tintedBg,
                                        color: theme.mutedText,
                                      }
                                }
                              >
                                {item.tag}
                              </span>
                            ) : (
                              <span />
                            )}
                          </div>
                          <h3 className="mt-3 text-[18px] font-medium tracking-[-0.025em] leading-snug">
                            {item.title}
                          </h3>
                          {item.description && (
                            <p
                              className="mt-2 text-[13.5px] leading-relaxed"
                              style={{ color: theme.mutedText }}
                            >
                              {item.description}
                            </p>
                          )}
                        </div>

                        {item.price && (
                          <div
                            className="pt-3.5 flex items-center justify-between font-mono text-sm font-semibold"
                            style={{ borderTop: `1px solid ${theme.border}` }}
                          >
                            <span>{item.price}</span>
                            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {services.layout === "menu" && (
                  <div className="grid gap-x-8 gap-y-4 @md:grid-cols-2">
                    {services.data.items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-[12px] p-4 @sm:p-5"
                        style={{
                          backgroundColor: theme.cardBg,
                          border: `1px solid ${theme.border}`,
                        }}
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="text-[15.5px] font-medium tracking-[-0.02em]">
                            {item.title}
                          </h3>
                          {item.price && (
                            <span className="shrink-0 font-mono text-[13px] font-medium">
                              {item.price}
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p
                            className="mt-1.5 text-[13px] leading-relaxed"
                            style={{ color: theme.mutedText }}
                          >
                            {item.description}
                          </p>
                        )}
                        {item.tag && (
                          <span
                            className="mt-2.5 inline-block rounded-[4px] px-2 py-0.5 text-[10px] font-semibold"
                            style={{
                              backgroundColor: item.featured
                                ? theme.badgeBg
                                : theme.tintedBg,
                              color: item.featured
                                ? theme.badgeText
                                : theme.mutedText,
                            }}
                          >
                            {item.tag}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        }

        // SHOWCASE / SELECTED WORK
        if (sectionId === "showcase") {
          const showcase = page.sections.showcase;
          const items = showcase.data.items;
          return (
            <section
              key="showcase"
              id="section-showcase"
              className="scroll-mt-16"
              style={{
                backgroundColor: sectionBg,
                borderBottom: `1px solid ${theme.border}`,
              }}
            >
              <div className="mx-auto max-w-[1040px] px-5 py-14 @sm:px-8 @sm:py-20">
                <SectionHeader
                  indexNumber={indexNumber}
                  eyebrow={showcase.data.eyebrow}
                  heading={showcase.data.heading}
                  subheading={showcase.data.subheading}
                  theme={theme}
                />

                {showcase.layout === "cards" && (
                  <div className="grid gap-5 @md:grid-cols-2">
                    {items.map((item, i) => (
                      <div
                        key={item.id}
                        className="rounded-[14px] overflow-hidden flex flex-col justify-between"
                        style={{
                          backgroundColor: theme.cardBg,
                          border: `1px solid ${theme.border}`,
                        }}
                      >
                        {item.imageUrl.trim() ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="h-48 w-full object-cover"
                            style={{ borderBottom: `1px solid ${theme.border}` }}
                          />
                        ) : (
                          <div
                            className="h-36 p-5 flex items-end justify-between"
                            style={{
                              background: theme.placeholderVisualBg,
                              borderBottom: `1px solid ${theme.border}`,
                            }}
                          >
                            <span className="font-mono text-xs opacity-65">
                              CASE / 0{i + 1}
                            </span>
                            {item.tag && (
                              <span
                                className="rounded-[5px] px-2.5 py-0.5 text-[11px] font-medium"
                                style={{
                                  backgroundColor: theme.cardBg,
                                  border: `1px solid ${theme.border}`,
                                }}
                              >
                                {item.tag}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="p-5 @sm:p-6 flex-1 flex flex-col justify-between gap-4">
                          <div>
                            {item.imageUrl.trim() && item.tag && (
                              <span
                                className="mb-2 inline-block text-[11px] font-medium"
                                style={{ color: theme.mutedText }}
                              >
                                {item.tag}
                              </span>
                            )}
                            <h3 className="text-[19px] font-medium tracking-[-0.025em]">
                              {item.title}
                            </h3>
                            {item.description && (
                              <p
                                className="mt-2 text-[13.5px] leading-relaxed"
                                style={{ color: theme.mutedText }}
                              >
                                {item.description}
                              </p>
                            )}
                          </div>

                          {item.outcome && (
                            <div
                              className="pt-3 flex items-center justify-between text-xs font-medium"
                              style={{ borderTop: `1px solid ${theme.border}` }}
                            >
                              <span style={{ color: theme.mutedText }}>
                                Outcome
                              </span>
                              <span>{item.outcome}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {showcase.layout === "featured" && items.length > 0 && (
                  <div className="space-y-4">
                    {/* Lead Spotlight */}
                    <div
                      className="rounded-[16px] overflow-hidden grid @lg:grid-cols-[1.05fr_0.95fr]"
                      style={{
                        backgroundColor: theme.cardBg,
                        border: `1px solid ${theme.border}`,
                      }}
                    >
                      {items[0].imageUrl.trim() ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={items[0].imageUrl}
                          alt={items[0].title}
                          className="h-56 @lg:h-full w-full object-cover"
                        />
                      ) : (
                        <div
                          className="min-h-[200px] p-6 flex flex-col justify-between"
                          style={{ background: theme.placeholderVisualBg }}
                        >
                          <span
                            className="self-start rounded-[5px] px-2 py-0.5 text-[10.5px] font-semibold"
                            style={{
                              backgroundColor: theme.badgeBg,
                              color: theme.badgeText,
                            }}
                          >
                            FEATURED WORK
                          </span>
                          <span className="font-mono text-xs opacity-70">
                            {items[0].tag || "01 / CASE STUDY"}
                          </span>
                        </div>
                      )}

                      <div className="p-6 @sm:p-8 flex flex-col justify-between gap-4">
                        <div>
                          {items[0].tag && (
                            <p
                              className="font-mono text-[11px] uppercase tracking-wider"
                              style={{ color: theme.mutedText }}
                            >
                              {items[0].tag}
                            </p>
                          )}
                          <h3 className="mt-2 text-2xl font-medium tracking-[-0.035em]">
                            {items[0].title}
                          </h3>
                          {items[0].description && (
                            <p
                              className="mt-2.5 text-[14px] leading-relaxed"
                              style={{ color: theme.mutedText }}
                            >
                              {items[0].description}
                            </p>
                          )}
                        </div>
                        {items[0].outcome && (
                          <div
                            className="pt-3.5 text-xs font-semibold"
                            style={{ borderTop: `1px solid ${theme.border}` }}
                          >
                            {items[0].outcome}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Supporting Items */}
                    {items.length > 1 && (
                      <div className="grid gap-4 @md:grid-cols-2">
                        {items.slice(1).map((item) => (
                          <div
                            key={item.id}
                            className="rounded-[14px] p-5"
                            style={{
                              backgroundColor: theme.cardBg,
                              border: `1px solid ${theme.border}`,
                            }}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="text-base font-medium tracking-[-0.02em]">
                                {item.title}
                              </h4>
                              {item.tag && (
                                <span
                                  className="font-mono text-[11px]"
                                  style={{ color: theme.mutedText }}
                                >
                                  {item.tag}
                                </span>
                              )}
                            </div>
                            {item.description && (
                              <p
                                className="mt-2 text-[13px] leading-relaxed"
                                style={{ color: theme.mutedText }}
                              >
                                {item.description}
                              </p>
                            )}
                            {item.outcome && (
                              <p className="mt-3 text-xs font-medium">
                                {item.outcome}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {showcase.layout === "index" && (
                  <div
                    className="rounded-[14px] overflow-hidden"
                    style={{
                      backgroundColor: theme.cardBg,
                      border: `1px solid ${theme.border}`,
                    }}
                  >
                    {items.map((item, i) => (
                      <div
                        key={item.id}
                        className="grid gap-2 @md:grid-cols-[70px_1fr_1.1fr_auto] @md:items-baseline p-5 @sm:px-6"
                        style={{
                          borderTop:
                            i === 0 ? "none" : `1px solid ${theme.border}`,
                        }}
                      >
                        <span
                          className="font-mono text-xs"
                          style={{ color: theme.mutedText }}
                        >
                          /{String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="text-[16px] font-medium tracking-[-0.02em]">
                            {item.title}
                          </h3>
                          {item.tag && (
                            <p
                              className="text-xs mt-0.5"
                              style={{ color: theme.mutedText }}
                            >
                              {item.tag}
                            </p>
                          )}
                        </div>
                        <p
                          className="text-[13.5px] leading-relaxed"
                          style={{ color: theme.mutedText }}
                        >
                          {item.description}
                        </p>
                        {item.outcome && (
                          <span
                            className="self-start @md:self-auto rounded-[5px] px-2.5 py-0.5 font-mono text-[11px] font-medium"
                            style={{
                              backgroundColor: theme.tintedBg,
                              border: `1px solid ${theme.border}`,
                            }}
                          >
                            {item.outcome}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        }

        // PROCESS / HOW WE WORK
        if (sectionId === "process") {
          const process = page.sections.process;
          return (
            <section
              key="process"
              id="section-process"
              className="scroll-mt-16"
              style={{
                backgroundColor: sectionBg,
                borderBottom: `1px solid ${theme.border}`,
              }}
            >
              <div className="mx-auto max-w-[1040px] px-5 py-14 @sm:px-8 @sm:py-20">
                {process.layout === "cards" && (
                  <div>
                    <SectionHeader
                      indexNumber={indexNumber}
                      eyebrow={process.data.eyebrow}
                      heading={process.data.heading}
                      subheading={process.data.subheading}
                      theme={theme}
                    />
                    <div className="grid gap-4 @md:grid-cols-3">
                      {process.data.steps.map((step, i) => (
                        <div
                          key={step.id}
                          className="rounded-[14px] p-6 flex flex-col justify-between gap-4"
                          style={{
                            backgroundColor: theme.cardBg,
                            border: `1px solid ${theme.border}`,
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className="rounded-[5px] px-2 py-0.5 font-mono text-xs font-semibold"
                              style={{
                                backgroundColor: theme.badgeBg,
                                color: theme.badgeText,
                              }}
                            >
                              0{i + 1}
                            </span>
                            {step.duration && (
                              <span
                                className="font-mono text-[11px]"
                                style={{ color: theme.mutedText }}
                              >
                                {step.duration}
                              </span>
                            )}
                          </div>
                          <div>
                            <h3 className="text-[17px] font-medium tracking-[-0.025em]">
                              {step.title}
                            </h3>
                            {step.description && (
                              <p
                                className="mt-2 text-[13.5px] leading-relaxed"
                                style={{ color: theme.mutedText }}
                              >
                                {step.description}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {process.layout === "timeline" && (
                  <div className="grid gap-8 @lg:grid-cols-[0.85fr_1.15fr] @lg:items-start">
                    <SectionHeader
                      indexNumber={indexNumber}
                      eyebrow={process.data.eyebrow}
                      heading={process.data.heading}
                      subheading={process.data.subheading}
                      theme={theme}
                    />
                    <div className="space-y-3">
                      {process.data.steps.map((step, i) => (
                        <div
                          key={step.id}
                          className="rounded-[14px] p-5 flex items-start gap-4"
                          style={{
                            backgroundColor: theme.cardBg,
                            border: `1px solid ${theme.border}`,
                          }}
                        >
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] font-mono text-xs font-semibold"
                            style={{
                              backgroundColor: theme.tintedBg,
                              border: `1px solid ${theme.border}`,
                            }}
                          >
                            0{i + 1}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h3 className="text-base font-medium tracking-[-0.02em]">
                                {step.title}
                              </h3>
                              {step.duration && (
                                <span
                                  className="font-mono text-[11px]"
                                  style={{ color: theme.mutedText }}
                                >
                                  {step.duration}
                                </span>
                              )}
                            </div>
                            {step.description && (
                              <p
                                className="mt-1.5 text-[13.5px] leading-relaxed"
                                style={{ color: theme.mutedText }}
                              >
                                {step.description}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {process.layout === "strip" && (
                  <div>
                    <SectionHeader
                      indexNumber={indexNumber}
                      eyebrow={process.data.eyebrow}
                      heading={process.data.heading}
                      subheading={process.data.subheading}
                      theme={theme}
                    />
                    <div className="grid gap-6 @md:grid-cols-3">
                      {process.data.steps.map((step, i) => (
                        <div
                          key={step.id}
                          className="pt-5"
                          style={{ borderTop: `2px solid ${theme.pageText}` }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-sm font-semibold">
                              STEP 0{i + 1}
                            </span>
                            {step.duration && (
                              <span
                                className="font-mono text-xs"
                                style={{ color: theme.mutedText }}
                              >
                                {step.duration}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-3 text-lg font-medium tracking-[-0.025em]">
                            {step.title}
                          </h3>
                          {step.description && (
                            <p
                              className="mt-2 text-[13.5px] leading-relaxed"
                              style={{ color: theme.mutedText }}
                            >
                              {step.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        }

        // TESTIMONIALS / CLIENT NOTES
        if (sectionId === "testimonials") {
          const testimonials = page.sections.testimonials;
          const items = testimonials.data.items;
          return (
            <section
              key="testimonials"
              id="section-testimonials"
              className="scroll-mt-16"
              style={{
                backgroundColor: sectionBg,
                borderBottom: `1px solid ${theme.border}`,
              }}
            >
              <div className="mx-auto max-w-[1040px] px-5 py-14 @sm:px-8 @sm:py-20">
                <SectionHeader
                  indexNumber={indexNumber}
                  eyebrow={testimonials.data.eyebrow}
                  heading={testimonials.data.heading}
                  theme={theme}
                />

                {testimonials.layout === "cards" && (
                  <div className="grid gap-4 @md:grid-cols-2">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-[14px] p-6 flex flex-col justify-between gap-5"
                        style={{
                          backgroundColor: theme.cardBg,
                          border: `1px solid ${theme.border}`,
                        }}
                      >
                        <p className="text-[15px] leading-[1.65]">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                        <div
                          className="pt-3.5 flex items-center gap-3"
                          style={{ borderTop: `1px solid ${theme.border}` }}
                        >
                          <span
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold"
                            style={{
                              backgroundColor: theme.badgeBg,
                              color: theme.badgeText,
                            }}
                          >
                            {getInitials(item.author)}
                          </span>
                          <div>
                            <p className="text-xs font-semibold">
                              {item.author}
                            </p>
                            {item.role && (
                              <p
                                className="text-[11px]"
                                style={{ color: theme.mutedText }}
                              >
                                {item.role}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {testimonials.layout === "spotlight" && items.length > 0 && (
                  <div className="space-y-4">
                    <div
                      className="rounded-[16px] p-7 @sm:p-10"
                      style={{
                        backgroundColor: theme.cardBg,
                        border: `1px solid ${theme.border}`,
                      }}
                    >
                      <blockquote className="text-[20px] @sm:text-[26px] font-medium tracking-[-0.035em] leading-[1.28]">
                        &ldquo;{items[0].quote}&rdquo;
                      </blockquote>
                      <div className="mt-5 flex items-center gap-2.5 text-sm">
                        <span className="font-semibold">{items[0].author}</span>
                        {items[0].role && (
                          <span style={{ color: theme.mutedText }}>
                            · {items[0].role}
                          </span>
                        )}
                      </div>
                    </div>

                    {items.length > 1 && (
                      <div className="grid gap-4 @md:grid-cols-2">
                        {items.slice(1).map((item) => (
                          <div
                            key={item.id}
                            className="rounded-[12px] p-5"
                            style={{
                              backgroundColor: theme.cardBg,
                              border: `1px solid ${theme.border}`,
                            }}
                          >
                            <p
                              className="text-[13.5px] leading-relaxed"
                              style={{ color: theme.mutedText }}
                            >
                              &ldquo;{item.quote}&rdquo;
                            </p>
                            <p className="mt-3 text-xs font-semibold">
                              {item.author}
                              {item.role ? ` — ${item.role}` : ""}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {testimonials.layout === "minimal" && (
                  <div
                    className="rounded-[14px] overflow-hidden"
                    style={{
                      backgroundColor: theme.cardBg,
                      border: `1px solid ${theme.border}`,
                    }}
                  >
                    {items.map((item, i) => (
                      <div
                        key={item.id}
                        className="p-5 @sm:px-7 grid gap-3 @md:grid-cols-[1fr_220px] @md:items-baseline"
                        style={{
                          borderTop:
                            i === 0 ? "none" : `1px solid ${theme.border}`,
                        }}
                      >
                        <p className="text-[14.5px] leading-relaxed">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                        <div className="@md:text-right">
                          <p className="text-xs font-semibold">{item.author}</p>
                          {item.role && (
                            <p
                              className="text-[11px]"
                              style={{ color: theme.mutedText }}
                            >
                              {item.role}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        }

        // FAQ SECTION
        if (sectionId === "faq") {
          const faq = page.sections.faq;
          const items = faq.data.items;
          return (
            <section
              key="faq"
              id="section-faq"
              className="scroll-mt-16"
              style={{
                backgroundColor: sectionBg,
                borderBottom: `1px solid ${theme.border}`,
              }}
            >
              <div className="mx-auto max-w-[1040px] px-5 py-14 @sm:px-8 @sm:py-20">
                {faq.layout === "accordion" && (
                  <div>
                    <SectionHeader
                      indexNumber={indexNumber}
                      eyebrow={faq.data.eyebrow}
                      heading={faq.data.heading}
                      subheading={faq.data.subheading}
                      theme={theme}
                    />
                    <div
                      className="rounded-[14px] overflow-hidden"
                      style={{
                        backgroundColor: theme.cardBg,
                        border: `1px solid ${theme.border}`,
                      }}
                    >
                      {items.map((item, i) => {
                        const isOpen = openFaqId === item.id;
                        return (
                          <div
                            key={item.id}
                            className="px-5 @sm:px-6"
                            style={{
                              borderTop:
                                i === 0 ? "none" : `1px solid ${theme.border}`,
                            }}
                          >
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() =>
                                setOpenFaqId(isOpen ? null : item.id)
                              }
                              className="flex w-full items-center justify-between gap-4 py-4.5 text-left text-[15px] font-medium tracking-[-0.015em]"
                            >
                              <span>{item.question}</span>
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 shrink-0 transition-transform duration-150",
                                  isOpen && "rotate-180"
                                )}
                                style={{ color: theme.mutedText }}
                              />
                            </button>
                            {isOpen && (
                              <p
                                className="pb-5 text-[14px] leading-[1.65]"
                                style={{ color: theme.mutedText }}
                              >
                                {item.answer}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {faq.layout === "columns" && (
                  <div>
                    <SectionHeader
                      indexNumber={indexNumber}
                      eyebrow={faq.data.eyebrow}
                      heading={faq.data.heading}
                      subheading={faq.data.subheading}
                      theme={theme}
                    />
                    <div className="grid gap-4 @md:grid-cols-2">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-[14px] p-5 @sm:p-6"
                          style={{
                            backgroundColor: theme.cardBg,
                            border: `1px solid ${theme.border}`,
                          }}
                        >
                          <h3 className="text-[15.5px] font-medium tracking-[-0.02em]">
                            {item.question}
                          </h3>
                          <p
                            className="mt-2 text-[13.5px] leading-[1.6]"
                            style={{ color: theme.mutedText }}
                          >
                            {item.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {faq.layout === "split" && (
                  <div className="grid gap-8 @lg:grid-cols-[0.85fr_1.15fr] @lg:items-start">
                    <SectionHeader
                      indexNumber={indexNumber}
                      eyebrow={faq.data.eyebrow}
                      heading={faq.data.heading}
                      subheading={faq.data.subheading}
                      theme={theme}
                    />
                    <div
                      className="rounded-[14px] overflow-hidden"
                      style={{
                        backgroundColor: theme.cardBg,
                        border: `1px solid ${theme.border}`,
                      }}
                    >
                      {items.map((item, i) => (
                        <div
                          key={item.id}
                          className="p-5 @sm:p-6"
                          style={{
                            borderTop:
                              i === 0 ? "none" : `1px solid ${theme.border}`,
                          }}
                        >
                          <h3 className="text-[15.5px] font-medium tracking-[-0.02em]">
                            {item.question}
                          </h3>
                          <p
                            className="mt-1.5 text-[13.5px] leading-[1.6]"
                            style={{ color: theme.mutedText }}
                          >
                            {item.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        }

        // CONTACT, HOURS & LOCATION
        if (sectionId === "contact") {
          const contactSec = page.sections.contact;
          const c = contactSec.data;
          return (
            <section
              key="contact"
              id="section-contact"
              className="scroll-mt-16"
              style={
                contactSec.layout === "band"
                  ? {
                      ...theme.closingWashStyle,
                      borderBottom: `1px solid ${theme.border}`,
                    }
                  : {
                      backgroundColor: sectionBg,
                      borderBottom: `1px solid ${theme.border}`,
                    }
              }
            >
              <div className="mx-auto max-w-[1040px] px-5 py-14 @sm:px-8 @sm:py-20">
                {contactSec.layout === "split" && (
                  <div className="grid gap-6 @lg:grid-cols-[1.05fr_0.95fr]">
                    <div
                      className="rounded-[14px] p-6 @sm:p-8 flex flex-col justify-between gap-6"
                      style={{
                        backgroundColor: theme.cardBg,
                        border: `1px solid ${theme.border}`,
                      }}
                    >
                      <div>
                        <SectionHeader
                          indexNumber={indexNumber}
                          eyebrow={c.eyebrow}
                          heading={c.heading}
                          subheading={c.subheading}
                          theme={theme}
                        />
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        {whatsappUrl && (
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-10.5 items-center gap-2 rounded-[8px] px-4 text-[13px] font-medium"
                            style={{
                              backgroundColor: theme.primaryBtnBg,
                              color: theme.primaryBtnText,
                            }}
                          >
                            <MessageCircle className="h-4 w-4" />
                            <span>WhatsApp</span>
                          </a>
                        )}
                        {c.phone && (
                          <a
                            href={`tel:${cleanPhoneDigits(c.phone)}`}
                            className="inline-flex h-10.5 items-center gap-2 rounded-[8px] px-4 text-[13px] font-medium"
                            style={{
                              backgroundColor: whatsappUrl
                                ? theme.tintedBg
                                : theme.primaryBtnBg,
                              color: whatsappUrl
                                ? theme.pageText
                                : theme.primaryBtnText,
                              border: `1px solid ${theme.border}`,
                            }}
                          >
                            <Phone className="h-3.5 w-3.5" />
                            <span>{c.phone}</span>
                          </a>
                        )}
                        {c.email && (
                          <a
                            href={`mailto:${c.email}`}
                            className="inline-flex h-10.5 items-center gap-2 rounded-[8px] px-4 text-[13px] font-medium"
                            style={{
                              backgroundColor: theme.tintedBg,
                              color: theme.pageText,
                              border: `1px solid ${theme.border}`,
                            }}
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>{c.email}</span>
                          </a>
                        )}
                      </div>
                    </div>

                    <div
                      className="rounded-[14px] p-6 @sm:p-8 space-y-6"
                      style={{
                        backgroundColor: theme.cardBg,
                        border: `1px solid ${theme.border}`,
                      }}
                    >
                      {c.address && (
                        <div>
                          <p
                            className="font-mono text-[10.5px] uppercase tracking-[0.08em]"
                            style={{ color: theme.mutedText }}
                          >
                            LOCATION
                          </p>
                          <p className="mt-1.5 text-[14.5px] font-medium">
                            {c.address}
                          </p>
                          {mapLink && (
                            <a
                              href={mapLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium underline underline-offset-4"
                            >
                              <span>Open in Maps</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      )}

                      {c.hours.length > 0 && (
                        <div
                          className={c.address ? "pt-5" : ""}
                          style={
                            c.address
                              ? { borderTop: `1px solid ${theme.border}` }
                              : undefined
                          }
                        >
                          <p
                            className="font-mono text-[10.5px] uppercase tracking-[0.08em]"
                            style={{ color: theme.mutedText }}
                          >
                            HOURS
                          </p>
                          <div className="mt-2.5 space-y-2 text-[13px]">
                            {c.hours.map((h) => (
                              <div
                                key={h.id}
                                className="flex items-center justify-between gap-3"
                              >
                                <span style={{ color: theme.mutedText }}>
                                  {h.days}
                                </span>
                                <span className="font-mono text-xs font-medium">
                                  {h.time}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {contactSec.layout === "tiles" && (
                  <div>
                    <SectionHeader
                      indexNumber={indexNumber}
                      eyebrow={c.eyebrow}
                      heading={c.heading}
                      subheading={c.subheading}
                      theme={theme}
                    />
                    <div className="grid gap-4 @md:grid-cols-3">
                      <div
                        className="rounded-[14px] p-6 space-y-3"
                        style={{
                          backgroundColor: theme.cardBg,
                          border: `1px solid ${theme.border}`,
                        }}
                      >
                        <Phone className="h-4 w-4 opacity-75" />
                        <h3 className="text-base font-medium">Direct Reach</h3>
                        <div className="space-y-1.5 text-[13px]">
                          {c.phone && (
                            <a
                              href={`tel:${cleanPhoneDigits(c.phone)}`}
                              className="block font-mono hover:underline"
                            >
                              {c.phone}
                            </a>
                          )}
                          {c.email && (
                            <a
                              href={`mailto:${c.email}`}
                              className="block break-all hover:underline"
                              style={{ color: theme.mutedText }}
                            >
                              {c.email}
                            </a>
                          )}
                          {whatsappUrl && (
                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 pt-1 text-xs font-semibold"
                            >
                              <span>Message on WhatsApp</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>

                      <div
                        className="rounded-[14px] p-6 space-y-3"
                        style={{
                          backgroundColor: theme.cardBg,
                          border: `1px solid ${theme.border}`,
                        }}
                      >
                        <MapPin className="h-4 w-4 opacity-75" />
                        <h3 className="text-base font-medium">Address</h3>
                        <p
                          className="text-[13.5px] leading-relaxed"
                          style={{ color: theme.mutedText }}
                        >
                          {c.address || "By appointment"}
                        </p>
                        {mapLink && (
                          <a
                            href={mapLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold"
                          >
                            <span>Directions</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>

                      <div
                        className="rounded-[14px] p-6 space-y-3"
                        style={{
                          backgroundColor: theme.cardBg,
                          border: `1px solid ${theme.border}`,
                        }}
                      >
                        <Clock className="h-4 w-4 opacity-75" />
                        <h3 className="text-base font-medium">Schedule</h3>
                        <div className="space-y-1.5 text-xs">
                          {c.hours.map((h) => (
                            <div
                              key={h.id}
                              className="flex items-center justify-between gap-2"
                            >
                              <span style={{ color: theme.mutedText }}>
                                {h.days}
                              </span>
                              <span className="font-mono font-medium">
                                {h.time}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {contactSec.layout === "band" && (
                  <div className="mx-auto max-w-2xl text-center">
                    <SectionHeader
                      indexNumber={indexNumber}
                      eyebrow={c.eyebrow}
                      heading={c.heading}
                      subheading={c.subheading}
                      theme={theme}
                      centered
                    />
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      {whatsappUrl && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-11 items-center gap-2 rounded-[8px] px-5 text-[13.5px] font-medium"
                          style={{
                            backgroundColor: theme.primaryBtnBg,
                            color: theme.primaryBtnText,
                          }}
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Message on WhatsApp</span>
                        </a>
                      )}
                      {c.phone && (
                        <a
                          href={`tel:${cleanPhoneDigits(c.phone)}`}
                          className="inline-flex h-11 items-center gap-2 rounded-[8px] px-4 text-[13.5px] font-medium"
                          style={{
                            backgroundColor: theme.cardBg,
                            color: theme.pageText,
                            border: `1px solid ${theme.border}`,
                          }}
                        >
                          <Phone className="h-3.5 w-3.5" />
                          <span>{c.phone}</span>
                        </a>
                      )}
                      {c.email && (
                        <a
                          href={`mailto:${c.email}`}
                          className="inline-flex h-11 items-center gap-2 rounded-[8px] px-4 text-[13.5px] font-medium"
                          style={{
                            backgroundColor: theme.cardBg,
                            color: theme.pageText,
                            border: `1px solid ${theme.border}`,
                          }}
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>{c.email}</span>
                        </a>
                      )}
                    </div>

                    {(c.address || c.hours.length > 0) && (
                      <div
                        className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-[10px] px-5 py-3 text-xs"
                        style={{
                          backgroundColor: theme.cardBg,
                          border: `1px solid ${theme.border}`,
                          color: theme.mutedText,
                        }}
                      >
                        {c.address && <span>{c.address}</span>}
                        {c.hours[0] && (
                          <span>
                            {c.hours[0].days}: {c.hours[0].time}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>
          );
        }

        return null;
      })}

      {/* CALM COHESIVE PAGE FOOTER */}
      <footer className="py-8">
        <div className="mx-auto max-w-[1040px] px-5 @sm:px-8 flex flex-col @sm:flex-row items-start @sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-medium">{page.businessName}</span>
            {page.category && (
              <span style={{ color: theme.mutedText }}>· {page.category}</span>
            )}
          </div>
          <span
            className="font-mono text-[11px]"
            style={{ color: theme.mutedText }}
          >
            foliopage.co/{page.slug}
          </span>
        </div>
      </footer>
    </div>
  );
}
