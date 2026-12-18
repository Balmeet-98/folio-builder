"use client";

import { Check } from "lucide-react";
import { SECTION_CATALOG_META } from "@/lib/pages/defaults";
import type { SectionId } from "@/lib/pages/schema";
import { cn } from "@/lib/utils";

interface LayoutWireframeSelectorProps {
  sectionId: SectionId;
  value: string;
  disabled?: boolean;
  onChange: (nextLayout: string) => void;
}

function LayoutSchematic({
  sectionId,
  layoutId,
  active,
}: {
  sectionId: SectionId;
  layoutId: string;
  active: boolean;
}) {
  const bar = active ? "bg-[#1a2023]" : "bg-[#1a2023]/55";
  const muted = active ? "bg-[#5d686d]/45" : "bg-[#5d686d]/25";
  const card = active
    ? "bg-[#fefefb] border-[#bdd8ec]"
    : "bg-[#fefefb] border-[#dde3e4]";
  const accent = "bg-[#e7ef95]";

  // HERO
  if (sectionId === "hero") {
    if (layoutId === "editorial") {
      return (
        <div className="grid h-14 grid-cols-[1.25fr_0.9fr] gap-2 items-center px-2">
          <div className="space-y-1.5">
            <div className={cn("h-1.5 w-8 rounded-xs", accent)} />
            <div className={cn("h-2 w-full rounded-xs", bar)} />
            <div className={cn("h-1.5 w-4/5 rounded-xs", muted)} />
            <div className="flex gap-1 pt-0.5">
              <div className={cn("h-2.5 w-8 rounded-[3px]", bar)} />
              <div className={cn("h-2.5 w-6 rounded-[3px] border", card)} />
            </div>
          </div>
          <div className={cn("h-11 rounded-[5px] border p-1.5 space-y-1", card)}>
            <div className="h-4 rounded-[3px] bg-[#d8ecfc]" />
            <div className={cn("h-1 w-4/5 rounded-xs", muted)} />
            <div className={cn("h-1 w-3/5 rounded-xs", muted)} />
          </div>
        </div>
      );
    }
    if (layoutId === "centered") {
      return (
        <div className="flex h-14 flex-col items-center justify-center gap-1.5 px-3">
          <div className={cn("h-1.5 w-7 rounded-xs", accent)} />
          <div className={cn("h-2 w-4/5 rounded-xs", bar)} />
          <div className={cn("h-1.5 w-3/5 rounded-xs", muted)} />
          <div className="flex gap-1 pt-0.5">
            <div className={cn("h-2.5 w-8 rounded-[3px]", bar)} />
            <div className={cn("h-2.5 w-7 rounded-[3px] border", card)} />
          </div>
        </div>
      );
    }
    return (
      <div className="flex h-14 items-center px-2">
        <div className={cn("w-full rounded-[5px] border p-2 space-y-1.5", card)}>
          <div className="flex items-center justify-between border-b border-[#dde3e4] pb-1">
            <div className="flex items-center gap-1">
              <div className={cn("h-2.5 w-2.5 rounded-[2px]", accent)} />
              <div className={cn("h-1.5 w-10 rounded-xs", bar)} />
            </div>
            <div className={cn("h-1.5 w-6 rounded-xs", muted)} />
          </div>
          <div className="flex items-end justify-between gap-2">
            <div className={cn("h-2 w-3/5 rounded-xs", bar)} />
            <div className={cn("h-2.5 w-8 rounded-[3px]", bar)} />
          </div>
        </div>
      </div>
    );
  }

  // ABOUT
  if (sectionId === "about") {
    if (layoutId === "split") {
      return (
        <div className="grid h-14 grid-cols-[1.15fr_0.85fr] gap-2 items-center px-2">
          <div className="space-y-1.5">
            <div className={cn("h-2 w-4/5 rounded-xs", bar)} />
            <div className={cn("h-1.5 w-full rounded-xs", muted)} />
            <div className={cn("h-1.5 w-3/4 rounded-xs", muted)} />
          </div>
          <div className="space-y-1">
            <div className={cn("h-5 rounded-[4px] border p-1 flex items-center justify-between", card)}>
              <div className={cn("h-2 w-4 rounded-xs", bar)} />
              <div className={cn("h-1 w-6 rounded-xs", muted)} />
            </div>
            <div className={cn("h-5 rounded-[4px] border p-1 flex items-center justify-between", card)}>
              <div className={cn("h-2 w-4 rounded-xs", bar)} />
              <div className={cn("h-1 w-6 rounded-xs", muted)} />
            </div>
          </div>
        </div>
      );
    }
    if (layoutId === "pillars") {
      return (
        <div className="flex h-14 flex-col justify-center gap-1.5 px-2">
          <div className={cn("h-1.5 w-1/2 rounded-xs", bar)} />
          <div className="grid grid-cols-3 gap-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className={cn("h-8 rounded-[4px] border p-1 flex flex-col justify-between", card)}>
                <div className={cn("h-1.5 w-4 rounded-xs", accent)} />
                <div className={cn("h-1.5 w-full rounded-xs", muted)} />
              </div>
            ))}
          </div>
        </div>
      );
    }
    return (
      <div className="flex h-14 items-center px-2">
        <div className={cn("w-full rounded-[5px] border p-2 space-y-1.5", card)}>
          <div className={cn("h-2 w-5/6 rounded-xs", bar)} />
          <div className={cn("h-1.5 w-3/5 rounded-xs", muted)} />
          <div className="flex items-center justify-between pt-1 border-t border-[#dde3e4]">
            <div className={cn("h-1.5 w-8 rounded-xs", bar)} />
            <div className="flex gap-1">
              <div className={cn("h-2 w-5 rounded-[2px]", accent)} />
              <div className="h-2 w-5 rounded-[2px] bg-[#eff4f5]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SERVICES
  if (sectionId === "services") {
    if (layoutId === "list") {
      return (
        <div className="flex h-14 items-center px-2">
          <div className={cn("w-full rounded-[5px] border divide-y divide-[#dde3e4]", card)}>
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center justify-between px-2 py-1">
                <div className={cn("h-1.5 w-14 rounded-xs", i === 1 ? bar : muted)} />
                <div className={cn("h-1.5 w-5 rounded-xs", bar)} />
              </div>
            ))}
          </div>
        </div>
      );
    }
    if (layoutId === "cards") {
      return (
        <div className="grid h-14 grid-cols-3 gap-1.5 items-center px-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={cn(
                "h-11 rounded-[4px] border p-1.5 flex flex-col justify-between",
                card,
                i === 1 && "border-[#1a2023]"
              )}
            >
              <div className={cn("h-1.5 w-4 rounded-xs", i === 1 ? accent : muted)} />
              <div className={cn("h-1.5 w-full rounded-xs", bar)} />
              <div className={cn("h-1 w-3/5 rounded-xs", muted)} />
            </div>
          ))}
        </div>
      );
    }
    return (
      <div className="grid h-14 grid-cols-2 gap-1.5 items-center px-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={cn("h-5 rounded-[4px] border px-1.5 flex items-center justify-between", card)}>
            <div className={cn("h-1.5 w-9 rounded-xs", bar)} />
            <div className={cn("h-1 w-4 rounded-xs", muted)} />
          </div>
        ))}
      </div>
    );
  }

  // SHOWCASE
  if (sectionId === "showcase") {
    if (layoutId === "cards") {
      return (
        <div className="grid h-14 grid-cols-2 gap-1.5 items-center px-2">
          {[0, 1].map((i) => (
            <div key={i} className={cn("h-11 rounded-[5px] border overflow-hidden", card)}>
              <div className="h-5 bg-[#d8ecfc]" />
              <div className="p-1 space-y-1">
                <div className={cn("h-1.5 w-4/5 rounded-xs", bar)} />
                <div className={cn("h-1 w-3/5 rounded-xs", muted)} />
              </div>
            </div>
          ))}
        </div>
      );
    }
    if (layoutId === "featured") {
      return (
        <div className="flex h-14 flex-col justify-center gap-1 px-2">
          <div className={cn("grid grid-cols-[1fr_1.2fr] h-7 rounded-[4px] border overflow-hidden", card)}>
            <div className="bg-[#d8ecfc]" />
            <div className="p-1 space-y-1">
              <div className={cn("h-1.5 w-4/5 rounded-xs", bar)} />
              <div className={cn("h-1 w-3/5 rounded-xs", muted)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1">
            <div className={cn("h-4 rounded-[3px] border px-1.5 flex items-center", card)}>
              <div className={cn("h-1 w-8 rounded-xs", muted)} />
            </div>
            <div className={cn("h-4 rounded-[3px] border px-1.5 flex items-center", card)}>
              <div className={cn("h-1 w-8 rounded-xs", muted)} />
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className="flex h-14 items-center px-2">
        <div className={cn("w-full rounded-[5px] border divide-y divide-[#dde3e4]", card)}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center justify-between px-2 py-1">
              <div className="flex items-center gap-1.5">
                <div className={cn("h-1 w-2.5 rounded-xs", muted)} />
                <div className={cn("h-1.5 w-11 rounded-xs", bar)} />
              </div>
              <div className={cn("h-2 w-6 rounded-[2px]", i === 0 ? accent : "bg-[#eff4f5]")} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // PROCESS
  if (sectionId === "process") {
    if (layoutId === "cards") {
      return (
        <div className="grid h-14 grid-cols-3 gap-1.5 items-center px-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className={cn("h-10 rounded-[4px] border p-1.5 flex flex-col justify-between", card)}>
              <div className={cn("h-2 w-3.5 rounded-[2px]", accent)} />
              <div className={cn("h-1.5 w-full rounded-xs", bar)} />
            </div>
          ))}
        </div>
      );
    }
    if (layoutId === "timeline") {
      return (
        <div className="grid h-14 grid-cols-[0.75fr_1.25fr] gap-2 items-center px-2">
          <div className="space-y-1">
            <div className={cn("h-2 w-full rounded-xs", bar)} />
            <div className={cn("h-1 w-3/4 rounded-xs", muted)} />
          </div>
          <div className="space-y-1">
            {[0, 1].map((i) => (
              <div key={i} className={cn("h-5 rounded-[4px] border px-1.5 flex items-center gap-1.5", card)}>
                <div className={cn("h-2.5 w-2.5 rounded-[2px]", accent)} />
                <div className={cn("h-1.5 w-10 rounded-xs", bar)} />
              </div>
            ))}
          </div>
        </div>
      );
    }
    return (
      <div className="grid h-14 grid-cols-3 gap-2 items-center px-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="border-t-2 border-[#1a2023] pt-1.5 space-y-1">
            <div className={cn("h-1 w-5 rounded-xs", muted)} />
            <div className={cn("h-1.5 w-full rounded-xs", bar)} />
          </div>
        ))}
      </div>
    );
  }

  // TESTIMONIALS
  if (sectionId === "testimonials") {
    if (layoutId === "cards") {
      return (
        <div className="grid h-14 grid-cols-2 gap-1.5 items-center px-2">
          {[0, 1].map((i) => (
            <div key={i} className={cn("h-11 rounded-[5px] border p-1.5 flex flex-col justify-between", card)}>
              <div className="space-y-1">
                <div className={cn("h-1 w-full rounded-xs", muted)} />
                <div className={cn("h-1 w-4/5 rounded-xs", muted)} />
              </div>
              <div className="flex items-center gap-1">
                <div className={cn("h-2 w-2 rounded-full", accent)} />
                <div className={cn("h-1.5 w-8 rounded-xs", bar)} />
              </div>
            </div>
          ))}
        </div>
      );
    }
    if (layoutId === "spotlight") {
      return (
        <div className="flex h-14 flex-col justify-center gap-1 px-2">
          <div className={cn("h-7 rounded-[4px] border p-1.5 space-y-1", card)}>
            <div className={cn("h-1.5 w-5/6 rounded-xs", bar)} />
            <div className={cn("h-1 w-1/3 rounded-xs", muted)} />
          </div>
          <div className="grid grid-cols-2 gap-1">
            <div className={cn("h-4 rounded-[3px] border px-1.5 flex items-center", card)}>
              <div className={cn("h-1 w-9 rounded-xs", muted)} />
            </div>
            <div className={cn("h-4 rounded-[3px] border px-1.5 flex items-center", card)}>
              <div className={cn("h-1 w-9 rounded-xs", muted)} />
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className="flex h-14 items-center px-2">
        <div className={cn("w-full rounded-[5px] border divide-y divide-[#dde3e4]", card)}>
          {[0, 1].map((i) => (
            <div key={i} className="flex items-center justify-between px-2 py-1.5">
              <div className={cn("h-1.5 w-16 rounded-xs", muted)} />
              <div className={cn("h-1.5 w-6 rounded-xs", bar)} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // FAQ
  if (sectionId === "faq") {
    if (layoutId === "accordion") {
      return (
        <div className="flex h-14 items-center px-2">
          <div className={cn("w-full rounded-[5px] border divide-y divide-[#dde3e4]", card)}>
            <div className="px-2 py-1 space-y-1">
              <div className="flex items-center justify-between">
                <div className={cn("h-1.5 w-14 rounded-xs", bar)} />
                <div className={cn("h-1 w-2 rounded-xs", bar)} />
              </div>
              <div className={cn("h-1 w-11 rounded-xs", muted)} />
            </div>
            <div className="flex items-center justify-between px-2 py-1">
              <div className={cn("h-1.5 w-12 rounded-xs", muted)} />
              <div className={cn("h-1 w-2 rounded-xs", muted)} />
            </div>
          </div>
        </div>
      );
    }
    if (layoutId === "columns") {
      return (
        <div className="grid h-14 grid-cols-2 gap-1.5 items-center px-2">
          {[0, 1].map((i) => (
            <div key={i} className={cn("h-10 rounded-[4px] border p-1.5 space-y-1", card)}>
              <div className={cn("h-1.5 w-4/5 rounded-xs", bar)} />
              <div className={cn("h-1 w-full rounded-xs", muted)} />
              <div className={cn("h-1 w-3/5 rounded-xs", muted)} />
            </div>
          ))}
        </div>
      );
    }
    return (
      <div className="grid h-14 grid-cols-[0.7fr_1.3fr] gap-2 items-center px-2">
        <div className="space-y-1">
          <div className={cn("h-2 w-full rounded-xs", bar)} />
          <div className={cn("h-1 w-2/3 rounded-xs", muted)} />
        </div>
        <div className={cn("rounded-[4px] border divide-y divide-[#dde3e4]", card)}>
          <div className="p-1.5">
            <div className={cn("h-1.5 w-4/5 rounded-xs", bar)} />
          </div>
          <div className="p-1.5">
            <div className={cn("h-1.5 w-3/5 rounded-xs", muted)} />
          </div>
        </div>
      </div>
    );
  }

  // CONTACT
  if (layoutId === "split") {
    return (
      <div className="grid h-14 grid-cols-2 gap-1.5 items-center px-2">
        <div className={cn("h-11 rounded-[5px] border p-1.5 flex flex-col justify-between", card)}>
          <div className={cn("h-1.5 w-4/5 rounded-xs", bar)} />
          <div className="flex gap-1">
            <div className={cn("h-2.5 w-8 rounded-[2px]", bar)} />
            <div className="h-2.5 w-6 rounded-[2px] bg-[#eff4f5]" />
          </div>
        </div>
        <div className={cn("h-11 rounded-[5px] border p-1.5 space-y-1", card)}>
          <div className={cn("h-1.5 w-3/4 rounded-xs", bar)} />
          <div className={cn("h-1 w-full rounded-xs", muted)} />
          <div className={cn("h-1 w-4/5 rounded-xs", muted)} />
        </div>
      </div>
    );
  }
  if (layoutId === "tiles") {
    return (
      <div className="grid h-14 grid-cols-3 gap-1.5 items-center px-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className={cn("h-10 rounded-[4px] border p-1.5 space-y-1", card)}>
            <div className={cn("h-2 w-2 rounded-xs", accent)} />
            <div className={cn("h-1.5 w-full rounded-xs", bar)} />
            <div className={cn("h-1 w-3/4 rounded-xs", muted)} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex h-14 items-center px-2">
      <div className="w-full rounded-[5px] border border-[#cde3f5] bg-[#e3f1fc] p-2 flex flex-col items-center justify-center gap-1">
        <div className={cn("h-2 w-3/5 rounded-xs", bar)} />
        <div className="flex gap-1">
          <div className={cn("h-2.5 w-9 rounded-[3px]", bar)} />
          <div className={cn("h-2.5 w-7 rounded-[3px] border", card)} />
        </div>
      </div>
    </div>
  );
}

export function LayoutWireframeSelector({
  sectionId,
  value,
  disabled = false,
  onChange,
}: LayoutWireframeSelectorProps) {
  const meta = SECTION_CATALOG_META[sectionId];

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5d686d]">
          Section layout design
        </p>
        <span className="text-[11px] text-[#5d686d]">
          Switching preserves your text
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label={`${meta.name} layout design`}
        className="grid gap-2.5 sm:grid-cols-3"
      >
        {meta.layouts.map((layout, idx) => {
          const selected = value === layout.id;
          return (
            <button
              key={layout.id}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={disabled}
              onClick={() => onChange(layout.id)}
              className={cn(
                "group relative flex flex-col justify-between rounded-[12px] border p-2.5 text-left transition-all disabled:opacity-45 disabled:cursor-not-allowed",
                selected
                  ? "border-[#1a2023] bg-[#fefefb] shadow-[0_10px_26px_-18px_rgba(26,32,35,0.25)]"
                  : "border-[#dde3e4] bg-[#f7f9f7] hover:border-[#b9c5c8] hover:bg-[#fefefb]"
              )}
            >
              <div
                className={cn(
                  "rounded-[8px] border transition-colors overflow-hidden",
                  selected
                    ? "border-[#c7dfef] bg-[#eaf4fb]/75"
                    : "border-[#e3e8e9] bg-[#f2f5f4]"
                )}
              >
                <LayoutSchematic
                  sectionId={sectionId}
                  layoutId={layout.id}
                  active={selected}
                />
              </div>

              <div className="mt-2.5 space-y-0.5 px-0.5">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="font-mono text-[10px] text-[#5d686d]">
                    0{idx + 1}
                  </span>
                  {selected && (
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#e7ef95] text-[#1a2023]">
                      <Check className="h-2.5 w-2.5 stroke-[2.6]" />
                    </span>
                  )}
                </div>
                <p className="text-[12.5px] font-semibold tracking-[-0.015em] text-[#1a2023]">
                  {layout.name}
                </p>
                <p className="text-[11px] leading-snug text-[#5d686d]">
                  {layout.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
