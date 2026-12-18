"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeroHandleClaimProps {
  placeholder?: string;
  centered?: boolean;
}

export function HeroHandleClaim({
  placeholder = "atelier-kanso",
  centered = false,
}: HeroHandleClaimProps) {
  const router = useRouter();
  const [slug, setSlug] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = slug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]/g, "")
      .replace(/^-|-$/g, "");

    if (cleaned) {
      router.push(`/signup?slug=${encodeURIComponent(cleaned)}`);
    } else {
      router.push("/signup");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full max-w-[490px]",
        centered && "mx-auto"
      )}
    >
      <div className="flex h-11 w-full min-w-0 items-stretch overflow-hidden rounded-[8px] border border-[#d6dedf] bg-[#fefefb] transition-colors focus-within:border-[#1a2023]">
        <span className="flex shrink-0 select-none items-center whitespace-nowrap border-r border-[#dde3e4] bg-[#eff3f1] px-3 text-xs font-medium leading-none text-[#5d686d]">
          foliopage.co/
        </span>
        <input
          type="text"
          value={slug}
          onChange={(e) =>
            setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))
          }
          aria-label="Desired business page handle"
          placeholder={placeholder}
          spellCheck={false}
          className="h-11 min-w-0 flex-1 appearance-none border-0 bg-transparent px-3 py-0 text-[13.5px] font-medium leading-[44px] text-[#1a2023] placeholder:text-[#5d686d]/55 focus:outline-none"
        />
      </div>

      <Button
        type="submit"
        className="h-11 rounded-[8px] bg-[#1a2023] hover:bg-[#273035] text-[#fefefb] px-5 text-[13px] font-medium shrink-0 shadow-none active:scale-[0.99] transition-all"
      >
        <span>Claim your page</span>
        <span className="ml-2 inline-flex h-4.5 w-4.5 items-center justify-center rounded-[4px] bg-[#e7ef95] text-[#1a2023]">
          <ChevronRight className="h-3 w-3 stroke-[2.5]" />
        </span>
      </Button>
    </form>
  );
}
