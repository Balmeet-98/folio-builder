"use client";

import {
  ArrowDown,
  ArrowUp,
  Check,
  CheckCircle2,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
  XCircle,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { PAGE_THEMES } from "@/lib/pages/themes";
import type {
  AboutLayout,
  ContactLayout,
  FaqLayout,
  HeroCtaType,
  HeroLayout,
  PageThemeKey,
  ProcessLayout,
  SavePageInput,
  SectionId,
  ServicesLayout,
  ShowcaseLayout,
  TestimonialsLayout,
} from "@/lib/pages/schema";
import { LayoutWireframeSelector } from "./layout-wireframe-selector";
import { cn } from "@/lib/utils";

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
}

function moveItem<T>(arr: T[], index: number, dir: -1 | 1): T[] {
  const target = index + dir;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  const [item] = copy.splice(index, 1);
  copy.splice(target, 0, item);
  return copy;
}

const TEXTAREA_CLASS =
  "w-full rounded-[8px] border border-[#d6dedf] bg-[#fefefb] px-3 py-2 text-[13.5px] leading-relaxed text-[#1a2023] placeholder:text-[#5d686d]/55 focus:border-[#1a2023] focus:outline-none disabled:opacity-50";

const INPUT_CLASS =
  "h-10 rounded-[8px] border-[#d6dedf] bg-[#fefefb] text-[13.5px] shadow-none focus-visible:border-[#1a2023] focus-visible:ring-0";

export interface SlugStatusState {
  status: "idle" | "checking" | "available" | "unavailable";
  message?: string;
}

export function GeneralSettingsPanel({
  draft,
  onChange,
  slugStatus,
  onSlugInput,
}: {
  draft: SavePageInput;
  onChange: (updater: (prev: SavePageInput) => SavePageInput) => void;
  slugStatus: SlugStatusState;
  onSlugInput: (nextSlug: string) => void;
}) {
  return (
    <div className="space-y-6">
      {/* Identity & Handle Card */}
      <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
          Business Identity & URL
        </p>

        <div className="space-y-1.5">
          <Label htmlFor="gen-business-name" className="text-xs font-medium">
            Business or practice name
          </Label>
          <Input
            id="gen-business-name"
            value={draft.businessName}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, businessName: e.target.value }))
            }
            placeholder="Atelier Kanso"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor="gen-slug" className="text-xs font-medium">
              Public page handle
            </Label>
            {slugStatus.status === "checking" && (
              <span className="inline-flex items-center gap-1 text-[11px] text-[#5d686d]">
                <Loader2 className="h-3 w-3 animate-spin" />
                Checking availability...
              </span>
            )}
            {slugStatus.status === "available" && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#315a41]">
                <CheckCircle2 className="h-3 w-3" />
                Handle available
              </span>
            )}
            {slugStatus.status === "unavailable" && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#a43636]">
                <XCircle className="h-3 w-3" />
                {slugStatus.message || "Unavailable"}
              </span>
            )}
          </div>

          <div className="flex h-10.5 w-full min-w-0 items-stretch overflow-hidden rounded-[8px] border border-[#d6dedf] bg-[#fefefb] transition-colors focus-within:border-[#1a2023]">
            <span className="flex shrink-0 select-none items-center whitespace-nowrap border-r border-[#dde3e4] bg-[#eff3f1] px-3 text-xs font-medium text-[#5d686d]">
              foliopage.co/
            </span>
            <input
              id="gen-slug"
              type="text"
              value={draft.slug}
              spellCheck={false}
              onChange={(e) =>
                onSlugInput(
                  e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "")
                )
              }
              placeholder="your-business"
              className="h-full min-w-0 flex-1 bg-transparent px-3 font-mono text-[13px] font-medium text-[#1a2023] placeholder:text-[#5d686d]/55 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="gen-category" className="text-xs font-medium">
              Category & location
            </Label>
            <Input
              id="gen-category"
              value={draft.category}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, category: e.target.value }))
              }
              placeholder="Spatial Architecture · Zurich"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="gen-tagline" className="text-xs font-medium">
              Short summary / SEO description
            </Label>
            <Input
              id="gen-tagline"
              value={draft.tagline}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, tagline: e.target.value }))
              }
              placeholder="Concise one-line positioning"
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </div>

      {/* Cohesive Page Theme Selector */}
      <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-3.5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
            Unified Page Palette
          </p>
          <p className="mt-1 text-xs text-[#5d686d]">
            Every active section inherits this palette so combined sections
            always look harmonious.
          </p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {(Object.keys(PAGE_THEMES) as PageThemeKey[]).map((themeKey) => {
            const t = PAGE_THEMES[themeKey];
            const selected = draft.theme === themeKey;
            return (
              <button
                key={themeKey}
                type="button"
                onClick={() =>
                  onChange((prev) => ({ ...prev, theme: themeKey }))
                }
                className={cn(
                  "flex items-start gap-3 rounded-[12px] border p-3.5 text-left transition-all",
                  selected
                    ? "border-[#1a2023] bg-[#fefefb] shadow-[0_8px_22px_-16px_rgba(26,32,35,0.22)]"
                    : "border-[#dde3e4] bg-[#f7f9f7] hover:bg-[#fefefb]"
                )}
              >
                <span
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-black/10"
                  style={{ backgroundColor: t.swatchBg }}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-[4px]"
                    style={{ backgroundColor: t.swatchAccent }}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-[#1a2023]">
                      {t.name}
                    </span>
                    {selected && (
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#e7ef95] text-[#1a2023]">
                        <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-[#5d686d]">
                    {t.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function SectionEditorPanel({
  sectionId,
  draft,
  onChange,
}: {
  sectionId: SectionId;
  draft: SavePageInput;
  onChange: (updater: (prev: SavePageInput) => SavePageInput) => void;
}) {
  // 1. HERO
  if (sectionId === "hero") {
    const hero = draft.sections.hero;
    return (
      <div className="space-y-5">
        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5">
          <LayoutWireframeSelector
            sectionId="hero"
            value={hero.layout}
            onChange={(layout) =>
              onChange((prev) => ({
                ...prev,
                sections: {
                  ...prev.sections,
                  hero: {
                    ...prev.sections.hero,
                    layout: layout as HeroLayout,
                  },
                },
              }))
            }
          />
        </div>

        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
            Hero Content
          </p>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium">
              Status pill / availability badge (optional)
            </Label>
            <Input
              value={hero.data.badge}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    hero: {
                      ...prev.sections.hero,
                      data: {
                        ...prev.sections.hero.data,
                        badge: e.target.value,
                      },
                    },
                  },
                }))
              }
              placeholder="Accepting new client inquiries"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Main headline</Label>
            <textarea
              rows={2}
              value={hero.data.headline}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    hero: {
                      ...prev.sections.hero,
                      data: {
                        ...prev.sections.hero.data,
                        headline: e.target.value,
                      },
                    },
                  },
                }))
              }
              placeholder="Clear positioning headline for your business"
              className={TEXTAREA_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Supporting paragraph</Label>
            <textarea
              rows={3}
              value={hero.data.subheadline}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    hero: {
                      ...prev.sections.hero,
                      data: {
                        ...prev.sections.hero.data,
                        subheadline: e.target.value,
                      },
                    },
                  },
                }))
              }
              placeholder="Explain who you help and how clients work with you."
              className={TEXTAREA_CLASS}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Primary button text</Label>
              <Input
                value={hero.data.primaryCtaLabel}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      hero: {
                        ...prev.sections.hero,
                        data: {
                          ...prev.sections.hero.data,
                          primaryCtaLabel: e.target.value,
                        },
                      },
                    },
                  }))
                }
                placeholder="Inquire on WhatsApp"
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-medium">
                Primary button destination
              </Label>
              <select
                value={hero.data.primaryCtaType}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      hero: {
                        ...prev.sections.hero,
                        data: {
                          ...prev.sections.hero.data,
                          primaryCtaType: e.target.value as HeroCtaType,
                        },
                      },
                    },
                  }))
                }
                className="h-10 w-full rounded-[8px] border border-[#d6dedf] bg-[#fefefb] px-3 text-[13px] text-[#1a2023] focus:border-[#1a2023] focus:outline-none"
              >
                <option value="contact">Jump to Contact section</option>
                <option value="whatsapp">Open WhatsApp chat</option>
                <option value="phone">Call phone number</option>
                <option value="email">Send email</option>
                <option value="url">Custom booking / calendar link</option>
              </select>
            </div>
          </div>

          {hero.data.primaryCtaType === "url" && (
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">
                Custom booking or inquiry URL
              </Label>
              <Input
                value={hero.data.primaryCtaUrl}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      hero: {
                        ...prev.sections.hero,
                        data: {
                          ...prev.sections.hero.data,
                          primaryCtaUrl: e.target.value,
                        },
                      },
                    },
                  }))
                }
                placeholder="https://cal.com/your-studio"
                className={INPUT_CLASS}
              />
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">
                Secondary button text (optional)
              </Label>
              <Input
                value={hero.data.secondaryCtaLabel}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      hero: {
                        ...prev.sections.hero,
                        data: {
                          ...prev.sections.hero.data,
                          secondaryCtaLabel: e.target.value,
                        },
                      },
                    },
                  }))
                }
                placeholder="Explore services"
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-medium">
                Cover image URL (optional)
              </Label>
              <Input
                value={hero.data.coverImageUrl}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      hero: {
                        ...prev.sections.hero,
                        data: {
                          ...prev.sections.hero.data,
                          coverImageUrl: e.target.value,
                        },
                      },
                    },
                  }))
                }
                placeholder="https://..."
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <Label className="text-xs font-medium">
              Quick trust highlights (up to 3 short facts)
            </Label>
            <div className="grid gap-2 sm:grid-cols-3">
              {[0, 1, 2].map((idx) => (
                <Input
                  key={idx}
                  value={hero.data.highlights[idx] ?? ""}
                  onChange={(e) => {
                    const next = [
                      hero.data.highlights[0] ?? "",
                      hero.data.highlights[1] ?? "",
                      hero.data.highlights[2] ?? "",
                    ];
                    next[idx] = e.target.value;
                    onChange((prev) => ({
                      ...prev,
                      sections: {
                        ...prev.sections,
                        hero: {
                          ...prev.sections.hero,
                          data: {
                            ...prev.sections.hero.data,
                            highlights: next,
                          },
                        },
                      },
                    }));
                  }}
                  placeholder={`Highlight 0${idx + 1}`}
                  className={INPUT_CLASS}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. ABOUT & CREDENTIALS
  if (sectionId === "about") {
    const about = draft.sections.about;
    return (
      <div className="space-y-5">
        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5">
          <LayoutWireframeSelector
            sectionId="about"
            value={about.layout}
            disabled={!about.enabled}
            onChange={(layout) =>
              onChange((prev) => ({
                ...prev,
                sections: {
                  ...prev.sections,
                  about: {
                    ...prev.sections.about,
                    layout: layout as AboutLayout,
                  },
                },
              }))
            }
          />
        </div>

        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Section label</Label>
              <Input
                value={about.data.eyebrow}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      about: {
                        ...prev.sections.about,
                        data: { ...prev.sections.about.data, eyebrow: e.target.value },
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Section heading</Label>
              <Input
                value={about.data.heading}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      about: {
                        ...prev.sections.about,
                        data: { ...prev.sections.about.data, heading: e.target.value },
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Practice story / bio</Label>
            <textarea
              rows={4}
              value={about.data.body}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    about: {
                      ...prev.sections.about,
                      data: { ...prev.sections.about.data, body: e.target.value },
                    },
                  },
                }))
              }
              className={TEXTAREA_CLASS}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">
                Founder or lead name (optional)
              </Label>
              <Input
                value={about.data.founderName}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      about: {
                        ...prev.sections.about,
                        data: {
                          ...prev.sections.about.data,
                          founderName: e.target.value,
                        },
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-medium">
                Role or title (optional)
              </Label>
              <Input
                value={about.data.founderRole}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      about: {
                        ...prev.sections.about,
                        data: {
                          ...prev.sections.about.data,
                          founderRole: e.target.value,
                        },
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </div>

        {/* Credentials / Pillars List */}
        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
              Metrics & Pillars ({about.data.credentials.length}/6)
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={about.data.credentials.length >= 6}
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    about: {
                      ...prev.sections.about,
                      data: {
                        ...prev.sections.about.data,
                        credentials: [
                          ...prev.sections.about.data.credentials,
                          {
                            id: makeId("cred"),
                            value: "100%",
                            label: "New metric or pillar",
                            detail: "Short supporting context.",
                          },
                        ],
                      },
                    },
                  },
                }))
              }
              className="h-8 rounded-[7px] border-[#dde3e4] bg-[#f9faf7] text-xs shadow-none"
            >
              <Plus className="mr-1 h-3.5 w-3.5" />
              Add item
            </Button>
          </div>

          <div className="space-y-3">
            {about.data.credentials.map((cred, index) => (
              <div
                key={cred.id}
                className="rounded-[10px] border border-[#e3e8e9] bg-[#f8faf8] p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#5d686d]">
                    ITEM 0{index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          about: {
                            ...prev.sections.about,
                            data: {
                              ...prev.sections.about.data,
                              credentials:
                                prev.sections.about.data.credentials.filter(
                                  (c) => c.id !== cred.id
                                ),
                            },
                          },
                        },
                      }))
                    }
                    className="text-xs text-[#5d686d] hover:text-[#a43636] p-1"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-[120px_1fr]">
                  <Input
                    value={cred.value}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          about: {
                            ...prev.sections.about,
                            data: {
                              ...prev.sections.about.data,
                              credentials:
                                prev.sections.about.data.credentials.map((c) =>
                                  c.id === cred.id
                                    ? { ...c, value: e.target.value }
                                    : c
                                ),
                            },
                          },
                        },
                      }))
                    }
                    placeholder="12+ yrs"
                    className={INPUT_CLASS}
                  />
                  <Input
                    value={cred.label}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          about: {
                            ...prev.sections.about,
                            data: {
                              ...prev.sections.about.data,
                              credentials:
                                prev.sections.about.data.credentials.map((c) =>
                                  c.id === cred.id
                                    ? { ...c, label: e.target.value }
                                    : c
                                ),
                            },
                          },
                        },
                      }))
                    }
                    placeholder="Years in practice"
                    className={INPUT_CLASS}
                  />
                </div>

                <Input
                  value={cred.detail}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      sections: {
                        ...prev.sections,
                        about: {
                          ...prev.sections.about,
                          data: {
                            ...prev.sections.about.data,
                            credentials:
                              prev.sections.about.data.credentials.map((c) =>
                                c.id === cred.id
                                  ? { ...c, detail: e.target.value }
                                  : c
                              ),
                          },
                        },
                      },
                    }))
                  }
                  placeholder="Optional one-line note"
                  className={INPUT_CLASS}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 3. SERVICES & OFFERINGS
  if (sectionId === "services") {
    const services = draft.sections.services;
    return (
      <div className="space-y-5">
        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5">
          <LayoutWireframeSelector
            sectionId="services"
            value={services.layout}
            disabled={!services.enabled}
            onChange={(layout) =>
              onChange((prev) => ({
                ...prev,
                sections: {
                  ...prev.sections,
                  services: {
                    ...prev.sections.services,
                    layout: layout as ServicesLayout,
                  },
                },
              }))
            }
          />
        </div>

        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Section label</Label>
              <Input
                value={services.data.eyebrow}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      services: {
                        ...prev.sections.services,
                        data: {
                          ...prev.sections.services.data,
                          eyebrow: e.target.value,
                        },
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Section heading</Label>
              <Input
                value={services.data.heading}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      services: {
                        ...prev.sections.services,
                        data: {
                          ...prev.sections.services.data,
                          heading: e.target.value,
                        },
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium">
              Intro note (optional)
            </Label>
            <Input
              value={services.data.subheading}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    services: {
                      ...prev.sections.services,
                      data: {
                        ...prev.sections.services.data,
                        subheading: e.target.value,
                      },
                    },
                  },
                }))
              }
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
              Offerings ({services.data.items.length}/16)
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={services.data.items.length >= 16}
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    services: {
                      ...prev.sections.services,
                      data: {
                        ...prev.sections.services.data,
                        items: [
                          ...prev.sections.services.data.items,
                          {
                            id: makeId("srv"),
                            title: "New Service or Package",
                            description: "Concise scope summary and deliverables.",
                            price: "From $450",
                            tag: "",
                            featured: false,
                          },
                        ],
                      },
                    },
                  },
                }))
              }
              className="h-8 rounded-[7px] border-[#dde3e4] bg-[#f9faf7] text-xs shadow-none"
            >
              <Plus className="mr-1 h-3.5 w-3.5" />
              Add offering
            </Button>
          </div>

          <div className="space-y-3">
            {services.data.items.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-[10px] border border-[#e3e8e9] bg-[#f8faf8] p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#5d686d]">
                    OFFERING 0{idx + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          sections: {
                            ...prev.sections,
                            services: {
                              ...prev.sections.services,
                              data: {
                                ...prev.sections.services.data,
                                items: moveItem(
                                  prev.sections.services.data.items,
                                  idx,
                                  -1
                                ),
                              },
                            },
                          },
                        }))
                      }
                      className="p-1 text-[#5d686d] hover:text-[#1a2023] disabled:opacity-30"
                      aria-label="Move up"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === services.data.items.length - 1}
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          sections: {
                            ...prev.sections,
                            services: {
                              ...prev.sections.services,
                              data: {
                                ...prev.sections.services.data,
                                items: moveItem(
                                  prev.sections.services.data.items,
                                  idx,
                                  1
                                ),
                              },
                            },
                          },
                        }))
                      }
                      className="p-1 text-[#5d686d] hover:text-[#1a2023] disabled:opacity-30"
                      aria-label="Move down"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          sections: {
                            ...prev.sections,
                            services: {
                              ...prev.sections.services,
                              data: {
                                ...prev.sections.services.data,
                                items: prev.sections.services.data.items.filter(
                                  (s) => s.id !== item.id
                                ),
                              },
                            },
                          },
                        }))
                      }
                      className="p-1 text-[#5d686d] hover:text-[#a43636]"
                      aria-label="Delete offering"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-[1fr_140px]">
                  <Input
                    value={item.title}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          services: {
                            ...prev.sections.services,
                            data: {
                              ...prev.sections.services.data,
                              items: prev.sections.services.data.items.map(
                                (s) =>
                                  s.id === item.id
                                    ? { ...s, title: e.target.value }
                                    : s
                              ),
                            },
                          },
                        },
                      }))
                    }
                    placeholder="Service title"
                    className={INPUT_CLASS}
                  />
                  <Input
                    value={item.price}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          services: {
                            ...prev.sections.services,
                            data: {
                              ...prev.sections.services.data,
                              items: prev.sections.services.data.items.map(
                                (s) =>
                                  s.id === item.id
                                    ? { ...s, price: e.target.value }
                                    : s
                              ),
                            },
                          },
                        },
                      }))
                    }
                    placeholder="Price / Rate"
                    className={INPUT_CLASS}
                  />
                </div>

                <textarea
                  rows={2}
                  value={item.description}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      sections: {
                        ...prev.sections,
                        services: {
                          ...prev.sections.services,
                          data: {
                            ...prev.sections.services.data,
                            items: prev.sections.services.data.items.map((s) =>
                              s.id === item.id
                                ? { ...s, description: e.target.value }
                                : s
                            ),
                          },
                        },
                      },
                    }))
                  }
                  placeholder="Short description of what is included"
                  className={TEXTAREA_CLASS}
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                  <Input
                    value={item.tag}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          services: {
                            ...prev.sections.services,
                            data: {
                              ...prev.sections.services.data,
                              items: prev.sections.services.data.items.map(
                                (s) =>
                                  s.id === item.id
                                    ? { ...s, tag: e.target.value }
                                    : s
                              ),
                            },
                          },
                        },
                      }))
                    }
                    placeholder="Badge / duration (e.g. 60 min, Popular)"
                    className={cn(INPUT_CLASS, "sm:max-w-[240px] h-8.5 text-xs")}
                  />

                  <label className="inline-flex items-center gap-2 text-xs text-[#5d686d] cursor-pointer">
                    <Sparkles className="h-3.5 w-3.5 text-[#1a2023]" />
                    <span>Highlight as featured</span>
                    <Switch
                      checked={item.featured}
                      onCheckedChange={(checked) =>
                        onChange((prev) => ({
                          ...prev,
                          sections: {
                            ...prev.sections,
                            services: {
                              ...prev.sections.services,
                              data: {
                                ...prev.sections.services.data,
                                items: prev.sections.services.data.items.map(
                                  (s) =>
                                    s.id === item.id
                                      ? { ...s, featured: checked }
                                      : s
                                ),
                              },
                            },
                          },
                        }))
                      }
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 4. SHOWCASE / SELECTED WORK
  if (sectionId === "showcase") {
    const showcase = draft.sections.showcase;
    return (
      <div className="space-y-5">
        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5">
          <LayoutWireframeSelector
            sectionId="showcase"
            value={showcase.layout}
            disabled={!showcase.enabled}
            onChange={(layout) =>
              onChange((prev) => ({
                ...prev,
                sections: {
                  ...prev.sections,
                  showcase: {
                    ...prev.sections.showcase,
                    layout: layout as ShowcaseLayout,
                  },
                },
              }))
            }
          />
        </div>

        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Section label</Label>
              <Input
                value={showcase.data.eyebrow}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      showcase: {
                        ...prev.sections.showcase,
                        data: {
                          ...prev.sections.showcase.data,
                          eyebrow: e.target.value,
                        },
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Section heading</Label>
              <Input
                value={showcase.data.heading}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      showcase: {
                        ...prev.sections.showcase,
                        data: {
                          ...prev.sections.showcase.data,
                          heading: e.target.value,
                        },
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Intro note (optional)</Label>
            <Input
              value={showcase.data.subheading}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    showcase: {
                      ...prev.sections.showcase,
                      data: {
                        ...prev.sections.showcase.data,
                        subheading: e.target.value,
                      },
                    },
                  },
                }))
              }
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
              Projects & Cases ({showcase.data.items.length}/12)
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={showcase.data.items.length >= 12}
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    showcase: {
                      ...prev.sections.showcase,
                      data: {
                        ...prev.sections.showcase.data,
                        items: [
                          ...prev.sections.showcase.data.items,
                          {
                            id: makeId("work"),
                            title: "New Project or Space",
                            tag: "2026",
                            description:
                              "Brief summary of the project scope and execution.",
                            outcome: "Completed on schedule",
                            imageUrl: "",
                          },
                        ],
                      },
                    },
                  },
                }))
              }
              className="h-8 rounded-[7px] border-[#dde3e4] bg-[#f9faf7] text-xs shadow-none"
            >
              <Plus className="mr-1 h-3.5 w-3.5" />
              Add project
            </Button>
          </div>

          <div className="space-y-3">
            {showcase.data.items.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-[10px] border border-[#e3e8e9] bg-[#f8faf8] p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#5d686d]">
                    CASE 0{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          showcase: {
                            ...prev.sections.showcase,
                            data: {
                              ...prev.sections.showcase.data,
                              items: prev.sections.showcase.data.items.filter(
                                (w) => w.id !== item.id
                              ),
                            },
                          },
                        },
                      }))
                    }
                    className="p-1 text-[#5d686d] hover:text-[#a43636]"
                    aria-label="Delete project"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-[1fr_150px]">
                  <Input
                    value={item.title}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          showcase: {
                            ...prev.sections.showcase,
                            data: {
                              ...prev.sections.showcase.data,
                              items: prev.sections.showcase.data.items.map(
                                (w) =>
                                  w.id === item.id
                                    ? { ...w, title: e.target.value }
                                    : w
                              ),
                            },
                          },
                        },
                      }))
                    }
                    placeholder="Project or case title"
                    className={INPUT_CLASS}
                  />
                  <Input
                    value={item.tag}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          showcase: {
                            ...prev.sections.showcase,
                            data: {
                              ...prev.sections.showcase.data,
                              items: prev.sections.showcase.data.items.map(
                                (w) =>
                                  w.id === item.id
                                    ? { ...w, tag: e.target.value }
                                    : w
                              ),
                            },
                          },
                        },
                      }))
                    }
                    placeholder="2026 · Category"
                    className={INPUT_CLASS}
                  />
                </div>

                <textarea
                  rows={2}
                  value={item.description}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      sections: {
                        ...prev.sections,
                        showcase: {
                          ...prev.sections.showcase,
                          data: {
                            ...prev.sections.showcase.data,
                            items: prev.sections.showcase.data.items.map((w) =>
                              w.id === item.id
                                ? { ...w, description: e.target.value }
                                : w
                            ),
                          },
                        },
                      },
                    }))
                  }
                  placeholder="Summary of the work"
                  className={TEXTAREA_CLASS}
                />

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <Input
                    value={item.outcome}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          showcase: {
                            ...prev.sections.showcase,
                            data: {
                              ...prev.sections.showcase.data,
                              items: prev.sections.showcase.data.items.map(
                                (w) =>
                                  w.id === item.id
                                    ? { ...w, outcome: e.target.value }
                                    : w
                              ),
                            },
                          },
                        },
                      }))
                    }
                    placeholder="Key outcome (optional)"
                    className={INPUT_CLASS}
                  />
                  <Input
                    value={item.imageUrl}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          showcase: {
                            ...prev.sections.showcase,
                            data: {
                              ...prev.sections.showcase.data,
                              items: prev.sections.showcase.data.items.map(
                                (w) =>
                                  w.id === item.id
                                    ? { ...w, imageUrl: e.target.value }
                                    : w
                              ),
                            },
                          },
                        },
                      }))
                    }
                    placeholder="Image URL (optional)"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 5. PROCESS / HOW WE WORK
  if (sectionId === "process") {
    const process = draft.sections.process;
    return (
      <div className="space-y-5">
        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5">
          <LayoutWireframeSelector
            sectionId="process"
            value={process.layout}
            disabled={!process.enabled}
            onChange={(layout) =>
              onChange((prev) => ({
                ...prev,
                sections: {
                  ...prev.sections,
                  process: {
                    ...prev.sections.process,
                    layout: layout as ProcessLayout,
                  },
                },
              }))
            }
          />
        </div>

        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Section label</Label>
              <Input
                value={process.data.eyebrow}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      process: {
                        ...prev.sections.process,
                        data: {
                          ...prev.sections.process.data,
                          eyebrow: e.target.value,
                        },
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Section heading</Label>
              <Input
                value={process.data.heading}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      process: {
                        ...prev.sections.process,
                        data: {
                          ...prev.sections.process.data,
                          heading: e.target.value,
                        },
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Intro note (optional)</Label>
            <Input
              value={process.data.subheading}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    process: {
                      ...prev.sections.process,
                      data: {
                        ...prev.sections.process.data,
                        subheading: e.target.value,
                      },
                    },
                  },
                }))
              }
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
              Process Steps ({process.data.steps.length}/6)
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={process.data.steps.length >= 6}
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    process: {
                      ...prev.sections.process,
                      data: {
                        ...prev.sections.process.data,
                        steps: [
                          ...prev.sections.process.data.steps,
                          {
                            id: makeId("step"),
                            title: "Next Step",
                            description: "What happens during this phase.",
                            duration: "Week 2",
                          },
                        ],
                      },
                    },
                  },
                }))
              }
              className="h-8 rounded-[7px] border-[#dde3e4] bg-[#f9faf7] text-xs shadow-none"
            >
              <Plus className="mr-1 h-3.5 w-3.5" />
              Add step
            </Button>
          </div>

          <div className="space-y-3">
            {process.data.steps.map((step, idx) => (
              <div
                key={step.id}
                className="rounded-[10px] border border-[#e3e8e9] bg-[#f8faf8] p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#5d686d]">
                    STEP 0{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          process: {
                            ...prev.sections.process,
                            data: {
                              ...prev.sections.process.data,
                              steps: prev.sections.process.data.steps.filter(
                                (s) => s.id !== step.id
                              ),
                            },
                          },
                        },
                      }))
                    }
                    className="p-1 text-[#5d686d] hover:text-[#a43636]"
                    aria-label="Remove step"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-[1fr_130px]">
                  <Input
                    value={step.title}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          process: {
                            ...prev.sections.process,
                            data: {
                              ...prev.sections.process.data,
                              steps: prev.sections.process.data.steps.map((s) =>
                                s.id === step.id
                                  ? { ...s, title: e.target.value }
                                  : s
                              ),
                            },
                          },
                        },
                      }))
                    }
                    placeholder="Step title"
                    className={INPUT_CLASS}
                  />
                  <Input
                    value={step.duration}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          process: {
                            ...prev.sections.process,
                            data: {
                              ...prev.sections.process.data,
                              steps: prev.sections.process.data.steps.map((s) =>
                                s.id === step.id
                                  ? { ...s, duration: e.target.value }
                                  : s
                              ),
                            },
                          },
                        },
                      }))
                    }
                    placeholder="Timing (optional)"
                    className={INPUT_CLASS}
                  />
                </div>

                <textarea
                  rows={2}
                  value={step.description}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      sections: {
                        ...prev.sections,
                        process: {
                          ...prev.sections.process,
                          data: {
                            ...prev.sections.process.data,
                            steps: prev.sections.process.data.steps.map((s) =>
                              s.id === step.id
                                ? { ...s, description: e.target.value }
                                : s
                            ),
                          },
                        },
                      },
                    }))
                  }
                  placeholder="Step explanation"
                  className={TEXTAREA_CLASS}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 6. TESTIMONIALS
  if (sectionId === "testimonials") {
    const testimonials = draft.sections.testimonials;
    return (
      <div className="space-y-5">
        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5">
          <LayoutWireframeSelector
            sectionId="testimonials"
            value={testimonials.layout}
            disabled={!testimonials.enabled}
            onChange={(layout) =>
              onChange((prev) => ({
                ...prev,
                sections: {
                  ...prev.sections,
                  testimonials: {
                    ...prev.sections.testimonials,
                    layout: layout as TestimonialsLayout,
                  },
                },
              }))
            }
          />
        </div>

        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Section label</Label>
            <Input
              value={testimonials.data.eyebrow}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    testimonials: {
                      ...prev.sections.testimonials,
                      data: {
                        ...prev.sections.testimonials.data,
                        eyebrow: e.target.value,
                      },
                    },
                  },
                }))
              }
              className={INPUT_CLASS}
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Section heading</Label>
            <Input
              value={testimonials.data.heading}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    testimonials: {
                      ...prev.sections.testimonials,
                      data: {
                        ...prev.sections.testimonials.data,
                        heading: e.target.value,
                      },
                    },
                  },
                }))
              }
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
              Client Quotes ({testimonials.data.items.length}/8)
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={testimonials.data.items.length >= 8}
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    testimonials: {
                      ...prev.sections.testimonials,
                      data: {
                        ...prev.sections.testimonials.data,
                        items: [
                          ...prev.sections.testimonials.data.items,
                          {
                            id: makeId("test"),
                            quote: "Clear communication and thoughtful delivery from start to finish.",
                            author: "Client Name",
                            role: "Company or Project",
                          },
                        ],
                      },
                    },
                  },
                }))
              }
              className="h-8 rounded-[7px] border-[#dde3e4] bg-[#f9faf7] text-xs shadow-none"
            >
              <Plus className="mr-1 h-3.5 w-3.5" />
              Add quote
            </Button>
          </div>

          <div className="space-y-3">
            {testimonials.data.items.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-[10px] border border-[#e3e8e9] bg-[#f8faf8] p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#5d686d]">
                    QUOTE 0{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          testimonials: {
                            ...prev.sections.testimonials,
                            data: {
                              ...prev.sections.testimonials.data,
                              items:
                                prev.sections.testimonials.data.items.filter(
                                  (t) => t.id !== item.id
                                ),
                            },
                          },
                        },
                      }))
                    }
                    className="p-1 text-[#5d686d] hover:text-[#a43636]"
                    aria-label="Remove quote"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <textarea
                  rows={2}
                  value={item.quote}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      sections: {
                        ...prev.sections,
                        testimonials: {
                          ...prev.sections.testimonials,
                          data: {
                            ...prev.sections.testimonials.data,
                            items: prev.sections.testimonials.data.items.map(
                              (t) =>
                                t.id === item.id
                                  ? { ...t, quote: e.target.value }
                                  : t
                            ),
                          },
                        },
                      },
                    }))
                  }
                  placeholder="Client feedback"
                  className={TEXTAREA_CLASS}
                />

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <Input
                    value={item.author}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          testimonials: {
                            ...prev.sections.testimonials,
                            data: {
                              ...prev.sections.testimonials.data,
                              items: prev.sections.testimonials.data.items.map(
                                (t) =>
                                  t.id === item.id
                                    ? { ...t, author: e.target.value }
                                    : t
                              ),
                            },
                          },
                        },
                      }))
                    }
                    placeholder="Client name"
                    className={INPUT_CLASS}
                  />
                  <Input
                    value={item.role}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          testimonials: {
                            ...prev.sections.testimonials,
                            data: {
                              ...prev.sections.testimonials.data,
                              items: prev.sections.testimonials.data.items.map(
                                (t) =>
                                  t.id === item.id
                                    ? { ...t, role: e.target.value }
                                    : t
                              ),
                            },
                          },
                        },
                      }))
                    }
                    placeholder="Role or project"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 7. FAQ
  if (sectionId === "faq") {
    const faq = draft.sections.faq;
    return (
      <div className="space-y-5">
        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5">
          <LayoutWireframeSelector
            sectionId="faq"
            value={faq.layout}
            disabled={!faq.enabled}
            onChange={(layout) =>
              onChange((prev) => ({
                ...prev,
                sections: {
                  ...prev.sections,
                  faq: {
                    ...prev.sections.faq,
                    layout: layout as FaqLayout,
                  },
                },
              }))
            }
          />
        </div>

        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Section label</Label>
              <Input
                value={faq.data.eyebrow}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      faq: {
                        ...prev.sections.faq,
                        data: { ...prev.sections.faq.data, eyebrow: e.target.value },
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Section heading</Label>
              <Input
                value={faq.data.heading}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      faq: {
                        ...prev.sections.faq,
                        data: { ...prev.sections.faq.data, heading: e.target.value },
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Intro note (optional)</Label>
            <Input
              value={faq.data.subheading}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    faq: {
                      ...prev.sections.faq,
                      data: {
                        ...prev.sections.faq.data,
                        subheading: e.target.value,
                      },
                    },
                  },
                }))
              }
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
              Questions & Answers ({faq.data.items.length}/12)
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={faq.data.items.length >= 12}
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    faq: {
                      ...prev.sections.faq,
                      data: {
                        ...prev.sections.faq.data,
                        items: [
                          ...prev.sections.faq.data.items,
                          {
                            id: makeId("faq"),
                            question: "New common question?",
                            answer: "Clear, helpful answer for prospective clients.",
                          },
                        ],
                      },
                    },
                  },
                }))
              }
              className="h-8 rounded-[7px] border-[#dde3e4] bg-[#f9faf7] text-xs shadow-none"
            >
              <Plus className="mr-1 h-3.5 w-3.5" />
              Add Q&A
            </Button>
          </div>

          <div className="space-y-3">
            {faq.data.items.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-[10px] border border-[#e3e8e9] bg-[#f8faf8] p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#5d686d]">
                    Q&A 0{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        sections: {
                          ...prev.sections,
                          faq: {
                            ...prev.sections.faq,
                            data: {
                              ...prev.sections.faq.data,
                              items: prev.sections.faq.data.items.filter(
                                (q) => q.id !== item.id
                              ),
                            },
                          },
                        },
                      }))
                    }
                    className="p-1 text-[#5d686d] hover:text-[#a43636]"
                    aria-label="Remove FAQ"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <Input
                  value={item.question}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      sections: {
                        ...prev.sections,
                        faq: {
                          ...prev.sections.faq,
                          data: {
                            ...prev.sections.faq.data,
                            items: prev.sections.faq.data.items.map((q) =>
                              q.id === item.id
                                ? { ...q, question: e.target.value }
                                : q
                            ),
                          },
                        },
                      },
                    }))
                  }
                  placeholder="Question"
                  className={INPUT_CLASS}
                />

                <textarea
                  rows={2}
                  value={item.answer}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      sections: {
                        ...prev.sections,
                        faq: {
                          ...prev.sections.faq,
                          data: {
                            ...prev.sections.faq.data,
                            items: prev.sections.faq.data.items.map((q) =>
                              q.id === item.id
                                ? { ...q, answer: e.target.value }
                                : q
                            ),
                          },
                        },
                      },
                    }))
                  }
                  placeholder="Answer"
                  className={TEXTAREA_CLASS}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 8. CONTACT, HOURS & LOCATION
  const contact = draft.sections.contact;
  return (
    <div className="space-y-5">
      <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5">
        <LayoutWireframeSelector
          sectionId="contact"
          value={contact.layout}
          disabled={!contact.enabled}
          onChange={(layout) =>
            onChange((prev) => ({
              ...prev,
              sections: {
                ...prev.sections,
                contact: {
                  ...prev.sections.contact,
                  layout: layout as ContactLayout,
                },
              },
            }))
          }
        />
      </div>

      <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Section label</Label>
            <Input
              value={contact.data.eyebrow}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    contact: {
                      ...prev.sections.contact,
                      data: {
                        ...prev.sections.contact.data,
                        eyebrow: e.target.value,
                      },
                    },
                  },
                }))
              }
              className={INPUT_CLASS}
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Section heading</Label>
            <Input
              value={contact.data.heading}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    contact: {
                      ...prev.sections.contact,
                      data: {
                        ...prev.sections.contact.data,
                        heading: e.target.value,
                      },
                    },
                  },
                }))
              }
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-medium">Supporting note</Label>
          <Input
            value={contact.data.subheading}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                sections: {
                  ...prev.sections,
                  contact: {
                    ...prev.sections.contact,
                    data: {
                      ...prev.sections.contact.data,
                      subheading: e.target.value,
                    },
                  },
                },
              }))
            }
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Phone number</Label>
            <Input
              value={contact.data.phone}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    contact: {
                      ...prev.sections.contact,
                      data: {
                        ...prev.sections.contact.data,
                        phone: e.target.value,
                      },
                    },
                  },
                }))
              }
              placeholder="+1 (555) 234-5678"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium">
              WhatsApp number (with country code)
            </Label>
            <Input
              value={contact.data.whatsapp}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    contact: {
                      ...prev.sections.contact,
                      data: {
                        ...prev.sections.contact.data,
                        whatsapp: e.target.value,
                      },
                    },
                  },
                }))
              }
              placeholder="15552345678"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Direct email</Label>
            <Input
              type="email"
              value={contact.data.email}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    contact: {
                      ...prev.sections.contact,
                      data: {
                        ...prev.sections.contact.data,
                        email: e.target.value,
                      },
                    },
                  },
                }))
              }
              placeholder="hello@studio.com"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-medium">
              Studio or office address
            </Label>
            <Input
              value={contact.data.address}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  sections: {
                    ...prev.sections,
                    contact: {
                      ...prev.sections.contact,
                      data: {
                        ...prev.sections.contact.data,
                        address: e.target.value,
                      },
                    },
                  },
                }))
              }
              placeholder="140 Market Street, Suite 4B"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-medium">
            Custom Google Maps link (optional — auto-generated from address if
            blank)
          </Label>
          <Input
            value={contact.data.mapUrl}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                sections: {
                  ...prev.sections,
                  contact: {
                    ...prev.sections.contact,
                    data: {
                      ...prev.sections.contact.data,
                      mapUrl: e.target.value,
                    },
                  },
                },
              }))
            }
            placeholder="https://maps.google.com/..."
            className={INPUT_CLASS}
          />
        </div>
      </div>

      {/* Opening Hours */}
      <div className="rounded-[14px] border border-[#dde3e4] bg-[#fefefb] p-5 space-y-3.5">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
            Opening Hours ({contact.data.hours.length}/7)
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={contact.data.hours.length >= 7}
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                sections: {
                  ...prev.sections,
                  contact: {
                    ...prev.sections.contact,
                    data: {
                      ...prev.sections.contact.data,
                      hours: [
                        ...prev.sections.contact.data.hours,
                        {
                          id: makeId("hr"),
                          days: "Monday – Friday",
                          time: "09:00 – 17:00",
                        },
                      ],
                    },
                  },
                },
              }))
            }
            className="h-8 rounded-[7px] border-[#dde3e4] bg-[#f9faf7] text-xs shadow-none"
          >
            <Plus className="mr-1 h-3.5 w-3.5" />
            Add row
          </Button>
        </div>

        <div className="space-y-2.5">
          {contact.data.hours.map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-[1fr_1fr_auto] items-center gap-2"
            >
              <Input
                value={row.days}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      contact: {
                        ...prev.sections.contact,
                        data: {
                          ...prev.sections.contact.data,
                          hours: prev.sections.contact.data.hours.map((h) =>
                            h.id === row.id ? { ...h, days: e.target.value } : h
                          ),
                        },
                      },
                    },
                  }))
                }
                placeholder="Days"
                className={INPUT_CLASS}
              />
              <Input
                value={row.time}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      contact: {
                        ...prev.sections.contact,
                        data: {
                          ...prev.sections.contact.data,
                          hours: prev.sections.contact.data.hours.map((h) =>
                            h.id === row.id ? { ...h, time: e.target.value } : h
                          ),
                        },
                      },
                    },
                  }))
                }
                placeholder="09:00 – 18:00"
                className={INPUT_CLASS}
              />
              <button
                type="button"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    sections: {
                      ...prev.sections,
                      contact: {
                        ...prev.sections.contact,
                        data: {
                          ...prev.sections.contact.data,
                          hours: prev.sections.contact.data.hours.filter(
                            (h) => h.id !== row.id
                          ),
                        },
                      },
                    },
                  }))
                }
                className="p-2 text-[#5d686d] hover:text-[#a43636]"
                aria-label="Remove schedule row"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
