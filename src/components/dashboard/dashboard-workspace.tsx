"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Database,
  Eye,
  Globe,
  Layers,
  Loader2,
  LogOut,
  Maximize2,
  Minimize2,
  Monitor,
  RefreshCw,
  Save,
  Settings2,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { BusinessPageRenderer } from "@/components/page-renderer/business-page-renderer";
import {
  GeneralSettingsPanel,
  SectionEditorPanel,
  type SlugStatusState,
} from "./section-form-fields";
import { signOutAction } from "@/lib/auth/actions";
import {
  checkSlugAvailabilityAction,
  savePageAction,
} from "@/lib/pages/actions";
import {
  SECTION_CATALOG_META,
  normalizeSectionOrder,
} from "@/lib/pages/defaults";
import { PAGES_SCHEMA_SQL } from "@/lib/pages/sql-snippet";
import type {
  BusinessPageRecord,
  SavePageInput,
  SectionId,
} from "@/lib/pages/schema";
import { cn } from "@/lib/utils";

type ActivePanel = "general" | SectionId;

interface DashboardWorkspaceProps {
  initialPage: BusinessPageRecord;
  initialSchemaReady: boolean;
  userEmail: string;
}

function toSaveInput(record: BusinessPageRecord): SavePageInput {
  return {
    slug: record.slug,
    businessName: record.businessName,
    category: record.category,
    tagline: record.tagline,
    theme: record.theme,
    isPublished: record.isPublished,
    sectionOrder: normalizeSectionOrder(record.sectionOrder),
    sections: record.sections,
  };
}

export function DashboardWorkspace({
  initialPage,
  initialSchemaReady,
  userEmail,
}: DashboardWorkspaceProps) {
  const router = useRouter();
  const [schemaReady, setSchemaReady] = useState(initialSchemaReady);
  const [showSqlBlock, setShowSqlBlock] = useState(false);

  const [savedSnapshot, setSavedSnapshot] = useState<string>(() =>
    JSON.stringify(toSaveInput(initialPage))
  );
  const [draft, setDraft] = useState<SavePageInput>(() =>
    toSaveInput(initialPage)
  );

  const [activePanel, setActivePanel] = useState<ActivePanel>("hero");
  const [mobileView, setMobileView] = useState<"edit" | "preview">("edit");
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">(
    "desktop"
  );
  const [expandedPreview, setExpandedPreview] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  const [slugStatus, setSlugStatus] = useState<SlugStatusState>({
    status: "idle",
  });

  const [isSaving, startSaveTransition] = useTransition();
  const slugTimerRef = useRef<number | null>(null);

  const isDirty = useMemo(
    () => JSON.stringify(draft) !== savedSnapshot,
    [draft, savedSnapshot]
  );

  const orderedSections = useMemo(
    () => normalizeSectionOrder(draft.sectionOrder),
    [draft.sectionOrder]
  );

  const enabledCount = useMemo(
    () =>
      orderedSections.filter((id) => Boolean(draft.sections[id]?.enabled))
        .length,
    [orderedSections, draft.sections]
  );

  const updateDraft = useCallback(
    (updater: (prev: SavePageInput) => SavePageInput) => {
      setDraft((prev) => updater(prev));
    },
    []
  );

  const handleSlugInput = useCallback(
    (nextSlug: string) => {
      updateDraft((prev) => ({ ...prev, slug: nextSlug }));

      if (slugTimerRef.current) {
        window.clearTimeout(slugTimerRef.current);
      }

      if (!nextSlug || nextSlug.length < 2) {
        setSlugStatus({
          status: "unavailable",
          message: "At least 2 characters",
        });
        return;
      }

      setSlugStatus({ status: "checking" });
      slugTimerRef.current = window.setTimeout(async () => {
        const res = await checkSlugAvailabilityAction(nextSlug);
        if (res.available) {
          setSlugStatus({ status: "available" });
        } else {
          setSlugStatus({
            status: "unavailable",
            message: res.reason ?? "Handle taken",
          });
        }
      }, 350);
    },
    [updateDraft]
  );

  const persistPage = useCallback(
    (overridePublish?: boolean) => {
      const payload: SavePageInput = {
        ...draft,
        isPublished:
          typeof overridePublish === "boolean"
            ? overridePublish
            : draft.isPublished,
      };

      startSaveTransition(async () => {
        const result = await savePageAction(payload);
        if (typeof result.schemaReady === "boolean") {
          setSchemaReady(result.schemaReady);
        }

        if (!result.success || !result.page) {
          toast.error(result.error ?? "Could not save changes.");
          return;
        }

        const cleanSaved = toSaveInput(result.page);
        setDraft(cleanSaved);
        setSavedSnapshot(JSON.stringify(cleanSaved));

        if (result.warning) {
          toast.info(result.warning);
        } else if (typeof overridePublish === "boolean") {
          toast.success(
            overridePublish
              ? `Published live at /${cleanSaved.slug}`
              : "Switched page to private draft."
          );
        } else {
          toast.success("All changes saved.");
        }
      });
    },
    [draft]
  );

  // Keyboard shortcut Ctrl/Cmd + S
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!isSaving) {
          persistPage();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSaving, persistPage]);

  function toggleSectionEnabled(sectionId: SectionId, enabled: boolean) {
    if (sectionId === "hero") return;
    updateDraft((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [sectionId]: {
          ...prev.sections[sectionId],
          enabled,
        },
      },
    }));
  }

  function moveSectionOrder(sectionId: SectionId, direction: -1 | 1) {
    if (sectionId === "hero") return;
    updateDraft((prev) => {
      const current = normalizeSectionOrder(prev.sectionOrder);
      const idx = current.indexOf(sectionId);
      const targetIdx = idx + direction;
      // Keep hero locked at index 0
      if (idx <= 0 || targetIdx <= 0 || targetIdx >= current.length) {
        return prev;
      }
      const next = [...current];
      const [item] = next.splice(idx, 1);
      next.splice(targetIdx, 0, item);
      return { ...prev, sectionOrder: next };
    });
  }

  async function handleCopyPublicUrl() {
    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://foliopage.co";
    const fullUrl = `${origin}/${draft.slug}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedUrl(true);
      toast.success(`Copied ${fullUrl}`);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      toast.error("Unable to copy URL.");
    }
  }

  async function handleCopySql() {
    try {
      await navigator.clipboard.writeText(PAGES_SCHEMA_SQL);
      setCopiedSql(true);
      toast.success("Copied SQL migration to clipboard.");
      window.setTimeout(() => setCopiedSql(false), 2000);
    } catch {
      toast.error("Unable to copy SQL.");
    }
  }

  // Ordinal map for enabled non-hero sections so sidebar matches live page numbering
  const enabledOrdinalMap = useMemo(() => {
    const map: Partial<Record<SectionId, string>> = { hero: "00" };
    let counter = 1;
    for (const id of orderedSections) {
      if (id !== "hero" && draft.sections[id]?.enabled) {
        map[id] = String(counter).padStart(2, "0");
        counter++;
      }
    }
    return map;
  }, [orderedSections, draft.sections]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f9faf7] text-[#1a2023]">
      {/* STICKY WORKSPACE HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#dde3e4] bg-[#fefefb]/92 backdrop-blur-md">
        <div className="mx-auto flex min-h-15 max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Left: Brand + Handle Chip + Status */}
          <div className="flex min-w-0 items-center gap-3">
            <BrandLogo />

            <span
              aria-hidden="true"
              className="hidden sm:inline text-[#dde3e4]"
            >
              /
            </span>

            {/* Live Handle Chip */}
            <div className="hidden md:inline-flex items-center rounded-[8px] border border-[#dde3e4] bg-[#f5f7f5] p-0.5 pl-2.5 text-xs">
              <Globe className="mr-1.5 h-3.5 w-3.5 text-[#5d686d]" />
              <span className="font-mono text-[12px] text-[#5d686d]">
                /
              </span>
              <span className="font-mono text-[12px] font-medium text-[#1a2023] max-w-[180px] truncate">
                {draft.slug}
              </span>
              <button
                type="button"
                onClick={handleCopyPublicUrl}
                title="Copy public page link"
                className="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-[6px] text-[#5d686d] hover:bg-[#fefefb] hover:text-[#1a2023] transition-colors"
              >
                {copiedUrl ? (
                  <Check className="h-3 w-3 text-[#315a41]" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </button>
              <Link
                href={`/${draft.slug}`}
                target="_blank"
                title="Open page in new tab"
                className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] text-[#5d686d] hover:bg-[#fefefb] hover:text-[#1a2023] transition-colors"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Status Badge */}
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[5px] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em]",
                draft.isPublished
                  ? "bg-[#e7ef95] text-[#1a2023]"
                  : "border border-[#dde3e4] bg-[#eff3f1] text-[#5d686d]"
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  draft.isPublished ? "bg-[#315a41]" : "bg-[#5d686d]"
                )}
              />
              {draft.isPublished ? "Live" : "Draft"}
            </span>

            {isDirty && (
              <span className="hidden sm:inline-block text-[11px] font-medium text-[#5d686d]">
                · Unsaved edits
              </span>
            )}
          </div>

          {/* Right: Save, Publish & Sign Out */}
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isSaving}
              onClick={() => persistPage()}
              className="h-8.5 rounded-[8px] border-[#dde3e4] bg-[#fefefb] px-3 text-xs font-medium shadow-none"
            >
              {isSaving ? (
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="mr-1.5 h-3.5 w-3.5 stroke-[1.75]" />
              )}
              <span>Save</span>
            </Button>

            {draft.isPublished ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isSaving}
                onClick={() => persistPage(false)}
                className="h-8.5 rounded-[8px] border-[#dde3e4] bg-[#eff3f1] px-3 text-xs font-medium text-[#1a2023] shadow-none"
              >
                Unpublish
              </Button>
            ) : (
              <Button
                type="button"
                size="sm"
                disabled={isSaving}
                onClick={() => persistPage(true)}
                className="h-8.5 rounded-[8px] bg-[#1a2023] hover:bg-[#273035] text-[#fefefb] px-3.5 text-xs font-medium shadow-none"
              >
                <Sparkles className="mr-1.5 h-3.5 w-3.5 text-[#e7ef95]" />
                <span>Publish page</span>
              </Button>
            )}

            <form action={signOutAction}>
              <Button
                type="submit"
                variant="ghost"
                size="icon"
                title={`Signed in as ${userEmail} — Sign out`}
                aria-label="Sign out"
                className="h-8.5 w-8.5 rounded-[8px] text-[#5d686d] hover:text-[#1a2023] hover:bg-[#eff3f1]"
              >
                <LogOut className="h-4 w-4 stroke-[1.75]" />
              </Button>
            </form>
          </div>
        </div>

        {/* MOBILE / TABLET SUB-BAR: Handle Link + Edit/Preview Mode Switch */}
        <div className="flex xl:hidden items-center justify-between gap-2 border-t border-[#e5eaeb] bg-[#f5f7f5] px-4 py-2">
          <div className="flex min-w-0 items-center gap-1.5 text-xs">
            <button
              type="button"
              onClick={handleCopyPublicUrl}
              className="inline-flex min-w-0 items-center gap-1.5 rounded-[6px] border border-[#dde3e4] bg-[#fefefb] px-2.5 py-1 font-mono text-[11.5px] text-[#1a2023]"
            >
              <span className="truncate max-w-[155px]">/{draft.slug}</span>
              {copiedUrl ? (
                <Check className="h-3 w-3 shrink-0 text-[#315a41]" />
              ) : (
                <Copy className="h-3 w-3 shrink-0 text-[#5d686d]" />
              )}
            </button>
            <Link
              href={`/${draft.slug}`}
              target="_blank"
              className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-[#dde3e4] bg-[#fefefb] text-[#5d686d]"
              aria-label="Open public URL"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div
            role="tablist"
            aria-label="Mobile workspace view"
            className="grid grid-cols-2 rounded-[7px] border border-[#dde3e4] bg-[#fefefb] p-0.5 text-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileView === "edit"}
              onClick={() => setMobileView("edit")}
              className={cn(
                "rounded-[5px] px-2.5 py-1 text-[11.5px] font-medium transition-colors",
                mobileView === "edit"
                  ? "bg-[#1a2023] text-[#fefefb]"
                  : "text-[#5d686d]"
              )}
            >
              Configure
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileView === "preview"}
              onClick={() => setMobileView("preview")}
              className={cn(
                "inline-flex items-center gap-1 rounded-[5px] px-2.5 py-1 text-[11.5px] font-medium transition-colors",
                mobileView === "preview"
                  ? "bg-[#1a2023] text-[#fefefb]"
                  : "text-[#5d686d]"
              )}
            >
              <Eye className="h-3 w-3" />
              Preview
            </button>
          </div>
        </div>
      </header>

      {/* MANUAL SQL MIGRATION HELPER BANNER (Only visible until public.pages table exists) */}
      {!schemaReady && (
        <div className="border-b border-[#d5e3ef] bg-[#eaf4fc]">
          <div className="mx-auto max-w-[1600px] px-4 py-3 sm:px-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-2.5 text-xs">
                <span className="mt-0.5 sm:mt-0 inline-flex items-center gap-1 rounded-[5px] bg-[#e7ef95] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#1a2023]">
                  <Database className="h-3 w-3" />
                  Manual SQL Step
                </span>
                <p className="text-[#1a2023] leading-relaxed">
                  Run{" "}
                  <code className="font-mono text-[11px] bg-[#fefefb] px-1.5 py-0.5 rounded-[4px] border border-[#cde0ee]">
                    supabase/migrations/20261218000000_create_pages.sql
                  </code>{" "}
                  in your Supabase SQL Editor to activate public visitor access
                  at <strong className="font-mono">/{draft.slug}</strong>. Your
                  edits save safely in the meantime.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCopySql}
                  className="h-7.5 rounded-[6px] border-[#c4d9ea] bg-[#fefefb] text-xs shadow-none"
                >
                  {copiedSql ? (
                    <Check className="mr-1.5 h-3 w-3 text-[#315a41]" />
                  ) : (
                    <Copy className="mr-1.5 h-3 w-3" />
                  )}
                  Copy SQL
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSqlBlock((prev) => !prev)}
                  className="h-7.5 rounded-[6px] border-[#c4d9ea] bg-[#fefefb] text-xs shadow-none"
                >
                  <Code2 className="mr-1.5 h-3 w-3" />
                  {showSqlBlock ? "Hide SQL" : "View SQL"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  disabled={isSaving}
                  onClick={() => {
                    persistPage();
                    router.refresh();
                  }}
                  className="h-7.5 rounded-[6px] bg-[#1a2023] text-[#fefefb] text-xs shadow-none"
                >
                  <RefreshCw className="mr-1.5 h-3 w-3" />
                  Verify & Sync
                </Button>
              </div>
            </div>

            {showSqlBlock && (
              <pre className="max-h-56 overflow-auto rounded-[10px] border border-[#c4d9ea] bg-[#161c1f] p-3.5 font-mono text-[11px] leading-relaxed text-[#e8eff2]">
                {PAGES_SCHEMA_SQL}
              </pre>
            )}
          </div>
        </div>
      )}

      {/* MAIN WORKSPACE BODY */}
      <div className="mx-auto w-full max-w-[1600px] flex-1">
        <div
          className={cn(
            "grid min-h-[calc(100vh-64px)]",
            expandedPreview
              ? "xl:grid-cols-[1fr]"
              : "xl:grid-cols-[264px_minmax(420px,560px)_minmax(0,1fr)]"
          )}
        >
          {/* COLUMN 1: SECTION & SETTINGS RAIL */}
          {!expandedPreview && (
            <aside
              className={cn(
                "border-b xl:border-b-0 xl:border-r border-[#dde3e4] bg-[#f5f7f5]/85 p-4 sm:p-5",
                mobileView === "preview" && "hidden xl:block"
              )}
            >
              {/* Mobile / Tablet Compact Grid Selector (No ugly horizontal scrollbar!) */}
              <div className="xl:hidden space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
                  <span>Configure Page ({enabledCount} active sections)</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActivePanel("general")}
                    className={cn(
                      "flex items-center justify-center gap-1.5 rounded-[8px] border px-2 py-2 text-xs font-medium transition-colors",
                      activePanel === "general"
                        ? "border-[#1a2023] bg-[#1a2023] text-[#fefefb]"
                        : "border-[#dde3e4] bg-[#fefefb] text-[#5d686d]"
                    )}
                  >
                    <Settings2 className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">Theme & URL</span>
                  </button>

                  {orderedSections.map((id) => {
                    const meta = SECTION_CATALOG_META[id];
                    const enabled = Boolean(draft.sections[id]?.enabled);
                    const selected = activePanel === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setActivePanel(id)}
                        className={cn(
                          "flex items-center justify-between gap-1 rounded-[8px] border px-2.5 py-2 text-xs font-medium transition-colors",
                          selected
                            ? "border-[#9bc6e6] bg-[#daecf8] text-[#1a2023]"
                            : "border-[#dde3e4] bg-[#fefefb] text-[#1a2023]",
                          !enabled && !selected && "opacity-55"
                        )}
                      >
                        <span className="truncate">{meta.shortName}</span>
                        <span
                          className={cn(
                            "h-1.5 w-1.5 shrink-0 rounded-full",
                            enabled ? "bg-[#315a41]" : "bg-[#9aa5aa]"
                          )}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Desktop Sticky Full Section Architecture Rail */}
              <div className="hidden xl:flex xl:flex-col xl:sticky xl:top-20 space-y-5">
                <div>
                  <p className="px-2 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#5d686d]">
                    Page Identity
                  </p>
                  <button
                    type="button"
                    onClick={() => setActivePanel("general")}
                    className={cn(
                      "mt-1.5 flex w-full items-center justify-between rounded-[10px] border px-3 py-2.5 text-left text-[13px] font-medium transition-all",
                      activePanel === "general"
                        ? "border-[#a6cde9] bg-[#daecf8]/80 text-[#1a2023]"
                        : "border-transparent text-[#5d686d] hover:bg-[#fefefb] hover:border-[#dde3e4] hover:text-[#1a2023]"
                    )}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Settings2 className="h-3.5 w-3.5 stroke-[1.75]" />
                      <span>URL, Name & Palette</span>
                    </span>
                    <span className="rounded-[4px] bg-[#fefefb] border border-[#dde3e4] px-1.5 py-0.5 font-mono text-[10px] capitalize text-[#1a2023]">
                      {draft.theme}
                    </span>
                  </button>
                </div>

                <div>
                  <div className="flex items-center justify-between px-2">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#5d686d]">
                      Page Sections
                    </p>
                    <span className="rounded-[4px] bg-[#e7ef95] px-1.5 py-0.2 font-mono text-[10px] font-semibold text-[#1a2023]">
                      {enabledCount} active
                    </span>
                  </div>

                  <div className="mt-2 space-y-1.5">
                    {orderedSections.map((id, idx) => {
                      const meta = SECTION_CATALOG_META[id];
                      const secState = draft.sections[id];
                      const enabled = Boolean(secState?.enabled);
                      const selected = activePanel === id;
                      const ordinal = enabledOrdinalMap[id];
                      const layoutMeta = meta.layouts.find(
                        (l) => l.id === secState.layout
                      );

                      return (
                        <div
                          key={id}
                          className={cn(
                            "group rounded-[10px] border p-2.5 transition-all",
                            selected
                              ? "border-[#a6cde9] bg-[#daecf8]/75"
                              : "border-[#e3e8e9] bg-[#fefefb] hover:border-[#cad4d7]",
                            !enabled && !selected && "opacity-65 bg-[#f7f9f7]"
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => setActivePanel(id)}
                              className="flex min-w-0 flex-1 items-center gap-2 text-left"
                            >
                              <span
                                className={cn(
                                  "inline-flex h-5 w-6 shrink-0 items-center justify-center rounded-[4px] font-mono text-[10px] font-semibold",
                                  enabled
                                    ? "bg-[#1a2023] text-[#fefefb]"
                                    : "bg-[#e7ecea] text-[#5d686d]"
                                )}
                              >
                                {ordinal ?? "—"}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-[12.5px] font-semibold text-[#1a2023]">
                                  {meta.shortName}
                                </p>
                                <p className="truncate text-[10.5px] text-[#5d686d]">
                                  {enabled
                                    ? layoutMeta?.name ?? secState.layout
                                    : "Hidden"}
                                </p>
                              </div>
                            </button>

                            <div className="flex items-center gap-1 shrink-0">
                              {!meta.alwaysOn && (
                                <div className="flex flex-col opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                                  <button
                                    type="button"
                                    disabled={idx <= 1}
                                    onClick={() => moveSectionOrder(id, -1)}
                                    title="Move section earlier"
                                    aria-label={`Move ${meta.shortName} up`}
                                    className="p-0.5 text-[#5d686d] hover:text-[#1a2023] disabled:opacity-25"
                                  >
                                    <ArrowUp className="h-3 w-3" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={
                                      idx === orderedSections.length - 1
                                    }
                                    onClick={() => moveSectionOrder(id, 1)}
                                    title="Move section later"
                                    aria-label={`Move ${meta.shortName} down`}
                                    className="p-0.5 text-[#5d686d] hover:text-[#1a2023] disabled:opacity-25"
                                  >
                                    <ArrowDown className="h-3 w-3" />
                                  </button>
                                </div>
                              )}

                              {meta.alwaysOn ? (
                                <span className="rounded-[4px] bg-[#e7ef95] px-1.5 py-0.5 text-[9.5px] font-semibold text-[#1a2023]">
                                  Pinned
                                </span>
                              ) : (
                                <Switch
                                  checked={enabled}
                                  onCheckedChange={(checked) =>
                                    toggleSectionEnabled(id, checked)
                                  }
                                  aria-label={`Toggle ${meta.name}`}
                                />
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </aside>
          )}

          {/* COLUMN 2: STRUCTURED FORM PANEL */}
          {!expandedPreview && (
            <section
              aria-label="Section configuration form"
              className={cn(
                "border-b xl:border-b-0 xl:border-r border-[#dde3e4] bg-[#f9faf7] p-4 sm:p-6 lg:p-7 overflow-y-auto",
                mobileView === "preview" && "hidden xl:block"
              )}
            >
              <div className="mx-auto max-w-[560px] space-y-5">
                {activePanel === "general" ? (
                  <>
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#e7ef95] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.07em] text-[#1a2023]">
                        <Settings2 className="h-3 w-3" />
                        Page Identity & Theme
                      </span>
                      <h1 className="mt-2.5 text-2xl font-medium tracking-[-0.035em] text-[#1a2023]">
                        Business details & shared palette
                      </h1>
                      <p className="mt-1 text-[13px] text-[#5d686d]">
                        Set your URL handle and choose the shared visual theme
                        applied across all sections.
                      </p>
                    </div>

                    <GeneralSettingsPanel
                      draft={draft}
                      onChange={updateDraft}
                      slugStatus={slugStatus}
                      onSlugInput={handleSlugInput}
                    />
                  </>
                ) : (
                  <>
                    {/* Active Section Header + Mobile Reorder & Toggle Controls */}
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#dde3e4] pb-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#eff4f5] border border-[#dde3e4] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[#1a2023]">
                          <Layers className="h-3 w-3" />
                          Section{" "}
                          {enabledOrdinalMap[activePanel] ?? "Disabled"}
                        </span>
                        <h1 className="mt-2 text-2xl font-medium tracking-[-0.035em] text-[#1a2023]">
                          {SECTION_CATALOG_META[activePanel].name}
                        </h1>
                        <p className="mt-1 text-[13px] text-[#5d686d]">
                          {SECTION_CATALOG_META[activePanel].description}
                        </p>
                      </div>

                      {!SECTION_CATALOG_META[activePanel].alwaysOn && (
                        <div className="flex items-center gap-2 rounded-[9px] border border-[#dde3e4] bg-[#fefefb] px-3 py-1.5">
                          <div className="flex items-center gap-0.5 xl:hidden border-r border-[#dde3e4] pr-2 mr-1">
                            <button
                              type="button"
                              disabled={
                                orderedSections.indexOf(activePanel) <= 1
                              }
                              onClick={() =>
                                moveSectionOrder(activePanel, -1)
                              }
                              className="p-1 text-[#5d686d] hover:text-[#1a2023] disabled:opacity-30"
                              aria-label="Move section earlier"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={
                                orderedSections.indexOf(activePanel) ===
                                orderedSections.length - 1
                              }
                              onClick={() =>
                                moveSectionOrder(activePanel, 1)
                              }
                              className="p-1 text-[#5d686d] hover:text-[#1a2023] disabled:opacity-30"
                              aria-label="Move section later"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="text-xs font-medium text-[#1a2023]">
                            {draft.sections[activePanel].enabled
                              ? "Shown on page"
                              : "Hidden"}
                          </span>
                          <Switch
                            checked={draft.sections[activePanel].enabled}
                            onCheckedChange={(checked) =>
                              toggleSectionEnabled(activePanel, checked)
                            }
                          />
                        </div>
                      )}
                    </div>

                    <SectionEditorPanel
                      sectionId={activePanel}
                      draft={draft}
                      onChange={updateDraft}
                    />
                  </>
                )}
              </div>
            </section>
          )}

          {/* COLUMN 3: STICKY LIVE COHESIVE PREVIEW CANVAS */}
          <section
            aria-label="Live page preview"
            className={cn(
              "bg-[#eef2f1] p-3 sm:p-5 lg:p-6 flex flex-col",
              mobileView === "edit" && "hidden xl:flex"
            )}
          >
            <div className="xl:sticky xl:top-20 flex flex-col h-full max-h-[calc(100vh-104px)]">
              {/* Preview Frame Chrome Header */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a2023]">
                    <span className="h-2 w-2 rounded-full bg-[#315a41]" />
                    Live Cohesive Preview
                  </span>
                  <span className="font-mono text-[11px] text-[#5d686d]">
                    ({enabledCount} sections combined)
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <div className="hidden sm:inline-flex items-center rounded-[7px] border border-[#d6dedf] bg-[#fefefb] p-0.5">
                    <button
                      type="button"
                      onClick={() => setPreviewDevice("desktop")}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-[5px] px-2 py-1 text-[11px] font-medium transition-colors",
                        previewDevice === "desktop"
                          ? "bg-[#1a2023] text-[#fefefb]"
                          : "text-[#5d686d] hover:text-[#1a2023]"
                      )}
                    >
                      <Monitor className="h-3 w-3" />
                      Desktop
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewDevice("mobile")}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-[5px] px-2 py-1 text-[11px] font-medium transition-colors",
                        previewDevice === "mobile"
                          ? "bg-[#1a2023] text-[#fefefb]"
                          : "text-[#5d686d] hover:text-[#1a2023]"
                      )}
                    >
                      <Smartphone className="h-3 w-3" />
                      Phone
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedPreview((prev) => !prev)}
                    title={
                      expandedPreview
                        ? "Exit full-width preview"
                        : "Expand full-width preview"
                    }
                    className="hidden xl:inline-flex h-7.5 items-center gap-1 rounded-[7px] border border-[#d6dedf] bg-[#fefefb] px-2.5 text-[11px] font-medium text-[#1a2023] hover:bg-[#f9faf7]"
                  >
                    {expandedPreview ? (
                      <>
                        <Minimize2 className="h-3 w-3" />
                        <span>Split view</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3 w-3" />
                        <span>Expand</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Browser / Device Frame */}
              <div
                className={cn(
                  "mx-auto w-full flex-1 overflow-hidden rounded-[14px] border border-[#cfd8da] bg-[#fefefb] shadow-[0_22px_60px_-24px_rgba(26,32,35,0.2)] flex flex-col transition-all",
                  previewDevice === "mobile" && "max-w-[390px]"
                )}
              >
                {/* Mock Browser URL Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-[#e5eaeb] bg-[#f5f7f5] px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d6dedf]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d6dedf]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d6dedf]" />
                  </div>
                  <div className="flex min-w-0 items-center gap-1.5 rounded-[6px] border border-[#dde3e4] bg-[#fefefb] px-2.5 py-0.5 font-mono text-[11px] text-[#1a2023]">
                    <Globe className="h-3 w-3 shrink-0 text-[#5d686d]" />
                    <span className="truncate">
                      foliopage.co/{draft.slug || "your-business"}
                    </span>
                  </div>
                  <Link
                    href={`/${draft.slug}`}
                    target="_blank"
                    className="text-[11px] font-medium text-[#5d686d] hover:text-[#1a2023]"
                  >
                    Open ↗
                  </Link>
                </div>

                {/* Scrollable 1:1 Live Page Render */}
                <div className="flex-1 overflow-y-auto">
                  <BusinessPageRenderer page={draft} previewMode />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
