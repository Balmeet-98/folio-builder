import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  href?: string;
}

export function BrandLogo({ className, href = "/" }: BrandLogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[8px]",
        className
      )}
    >
      {/* Minimalist 4-quadrant geometric mark inspired by Alfonso */}
      <span
        aria-hidden="true"
        className="grid grid-cols-2 gap-[2px] p-[3px] h-5 w-5 items-center justify-center transition-transform duration-150 ease-out group-hover:scale-[1.03]"
      >
        <span className="h-[5.5px] w-[5.5px] rounded-[1.5px] bg-[#1a2023]" />
        <span className="h-[5.5px] w-[5.5px] rounded-[1.5px] bg-[#1a2023]/40" />
        <span className="h-[5.5px] w-[5.5px] rounded-[1.5px] bg-[#1a2023]/70" />
        <span className="h-[5.5px] w-[5.5px] rounded-[1.5px] bg-[#1a2023]" />
      </span>
      <span className="text-[17px] font-semibold tracking-[-0.04em] text-[#1a2023] leading-none">
        foliopage<sup className="text-[10px] font-medium ml-0.5 text-[#5d686d]">®</sup>
      </span>
    </Link>
  );
}
