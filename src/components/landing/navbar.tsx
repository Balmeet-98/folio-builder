"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface NavbarProps {
  isAuthenticated: boolean;
}

const NAV_ITEMS = [
  { label: "Product", href: "#workspace", hint: "Interactive section preview" },
  { label: "How it works", href: "#how-it-works", hint: "Form-first workflow" },
  { label: "Sections", href: "#sections", hint: "8 modular blocks & layouts" },
  { label: "Industries", href: "#industries", hint: "Built for high-presence work" },
  { label: "Pricing", href: "#pricing", hint: "Simple plans" },
  { label: "FAQ", href: "#faq", hint: "Common questions" },
];

export function Navbar({ isAuthenticated }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const quickLinks = [
    ...NAV_ITEMS,
    { label: "Claim your page", href: "/signup", hint: "Reserve foliopage.co/handle" },
    { label: "Sign in", href: "/login", hint: "Password or 6-digit email OTP" },
    { label: "Reset password", href: "/forgot-password", hint: "6-digit recovery code" },
  ].filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.hint.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-all duration-200",
          scrolled
            ? "bg-[#f9faf7]/88 backdrop-blur-md border-b border-[#dde3e4]/80"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <BrandLogo />

          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-7 text-[13.5px]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[#1a2023]/72 hover:text-[#1a2023] transition-colors font-medium tracking-[-0.01em]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Quick navigation search"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-[#1a2023]/70 hover:text-[#1a2023] hover:bg-[#1a2023]/[0.05] transition-colors"
            >
              <Search className="h-4 w-4 stroke-[1.75]" />
            </button>

            {isAuthenticated ? (
              <Button
                asChild
                className="h-8.5 rounded-[8px] bg-[#1a2023] hover:bg-[#273035] text-[#fefefb] px-3.5 text-[12.5px] font-medium shadow-none"
              >
                <Link href="/dashboard">Open workspace</Link>
              </Button>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-2.5 py-1.5 text-[13px] font-medium text-[#1a2023]/80 hover:text-[#1a2023] transition-colors rounded-[8px]"
                >
                  Sign in
                </Link>
                <Button
                  asChild
                  className="h-8.5 rounded-[8px] bg-[#1a2023] hover:bg-[#273035] text-[#fefefb] px-3.5 text-[12.5px] font-medium shadow-none"
                >
                  <Link href="/signup">Claim your page</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Drawer */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Quick navigation search"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-[#1a2023]/75 hover:bg-[#1a2023]/[0.05]"
            >
              <Search className="h-4 w-4 stroke-[1.75]" />
            </button>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="h-9 w-9 rounded-[8px] text-[#1a2023] hover:bg-[#1a2023]/[0.06]"
                >
                  <Menu className="h-4.5 w-4.5 stroke-[1.75]" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[300px] bg-[#f9faf7] border-l border-[#dde3e4] p-6 flex flex-col justify-between"
              >
                <div>
                  <SheetHeader className="text-left pb-5 border-b border-[#dde3e4]">
                    <SheetTitle asChild>
                      <div>
                        <BrandLogo />
                      </div>
                    </SheetTitle>
                  </SheetHeader>

                  <nav
                    aria-label="Mobile navigation"
                    className="mt-5 flex flex-col gap-1"
                  >
                    {NAV_ITEMS.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-[8px] px-3 py-2.5 text-sm font-medium text-[#1a2023] hover:bg-[#eff4f5] transition-colors"
                      >
                        <span>{item.label}</span>
                        <span className="text-[11px] text-[#5d686d]">
                          {item.hint.split(" ")[0]}
                        </span>
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="space-y-2 border-t border-[#dde3e4] pt-5">
                  {isAuthenticated ? (
                    <Button
                      asChild
                      className="w-full h-10 rounded-[8px] bg-[#1a2023] text-[#fefefb]"
                      onClick={() => setOpen(false)}
                    >
                      <Link href="/dashboard">Open workspace</Link>
                    </Button>
                  ) : (
                    <>
                      <Button
                        asChild
                        className="w-full h-10 rounded-[8px] bg-[#1a2023] text-[#fefefb]"
                        onClick={() => setOpen(false)}
                      >
                        <Link href="/signup">Claim your page</Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="w-full h-10 rounded-[8px] bg-[#fefefb] border-[#dde3e4]"
                        onClick={() => setOpen(false)}
                      >
                        <Link href="/login">Sign in</Link>
                      </Button>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Alfonso-style Quick Command / Jump Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#1a2023]/25 backdrop-blur-xs px-4 pt-20 sm:pt-28"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-[12px] border border-[#dde3e4] bg-[#fefefb] shadow-[0_24px_60px_-15px_rgba(26,32,35,0.18)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#dde3e4] px-4 py-3">
              <Search className="h-4 w-4 text-[#5d686d] stroke-[1.75]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                placeholder="Jump to sections, pricing, or account setup..."
                className="flex-1 bg-transparent text-sm text-[#1a2023] placeholder:text-[#5d686d] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="inline-flex items-center gap-1 rounded-[5px] bg-[#eff3f1] px-2 py-0.5 text-[11px] text-[#5d686d] hover:text-[#1a2023]"
              >
                <span>esc</span>
                <X className="h-3 w-3" />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2">
              {quickLinks.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-[#5d686d]">
                  No matching destinations. Try &ldquo;sections&rdquo; or &ldquo;signup&rdquo;.
                </p>
              ) : (
                quickLinks.map((item) =>
                  item.href.startsWith("#") ? (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between rounded-[8px] px-3 py-2.5 text-sm hover:bg-[#eff4f5] transition-colors"
                    >
                      <span className="font-medium text-[#1a2023]">
                        {item.label}
                      </span>
                      <span className="text-xs text-[#5d686d]">{item.hint}</span>
                    </a>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between rounded-[8px] px-3 py-2.5 text-sm hover:bg-[#eff4f5] transition-colors"
                    >
                      <span className="font-medium text-[#1a2023]">
                        {item.label}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#5d686d]">
                        {item.hint}
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </Link>
                  )
                )
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
