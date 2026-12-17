import Link from "next/link";
import { ArrowLeft, Check, Globe, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const configured = isSupabaseConfigured();

  return (
    <div className="min-h-screen grid lg:grid-cols-[1fr_1fr] bg-[#f9faf7] text-[#1a2023]">
      {/* Left Form Column */}
      <div className="flex flex-col justify-between px-5 py-6 sm:px-10 sm:py-8 lg:px-16 xl:px-20">
        <header className="flex items-center justify-between gap-4">
          <BrandLogo />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5d686d] hover:text-[#1a2023] transition-colors rounded-[8px] px-2.5 py-1.5"
          >
            <ArrowLeft className="h-3.5 w-3.5 stroke-[1.75]" />
            <span>Back to site</span>
          </Link>
        </header>

        <main className="my-auto py-10 w-full max-w-[420px] mx-auto">
          {children}

          {!configured && (
            <div
              role="status"
              className="mt-6 rounded-[10px] border border-[#dde3e4] bg-[#eff4f5]/80 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-[#5d686d]"
            >
              <span className="inline-block rounded-[3.5px] bg-[#e7ef95] px-1.5 py-0.2 text-[9.5px] font-semibold uppercase tracking-wider text-[#1a2023] mr-1.5">
                Setup
              </span>
              Add{" "}
              <code className="font-mono text-[11px] text-[#1a2023]">
                NEXT_PUBLIC_SUPABASE_URL
              </code>{" "}
              and{" "}
              <code className="font-mono text-[11px] text-[#1a2023]">
                NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
              </code>{" "}
              in <code className="font-mono text-[11px]">.env.local</code> for
              live OTP emails.
            </div>
          )}
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5d686d] border-t border-[#dde3e4] pt-5">
          <span>foliopage® · Structured presence</span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#315a41] stroke-[1.8]" />
            6-digit OTP verification
          </span>
        </footer>
      </div>

      {/* Right Sky-Atmosphere Workspace Specimen (Desktop) */}
      <aside className="hidden lg:flex flex-col justify-between border-l border-[#dde3e4] bg-alfonso-sky p-12 xl:p-16 relative overflow-hidden">
        <div className="max-w-md">
          <span className="inline-flex items-center gap-2 rounded-[6px] border border-white/80 bg-[#f9faf7]/75 backdrop-blur-xs px-2.5 py-1 text-xs font-medium text-[#1a2023]">
            <span className="rounded-[3.5px] bg-[#e7ef95] px-1.5 py-0.5 text-[10px] font-semibold text-[#1a2023]">
              SIMPLE
            </span>
            <span>Form-driven · Zero canvas editor</span>
          </span>

          <h2 className="mt-5 text-[38px] xl:text-[44px] font-medium tracking-[-0.05em] text-[#1a2023] leading-[1.04]">
            Less page building.
            <br />
            <span className="text-[#5d686d]">More credible presence.</span>
          </h2>
          <p className="mt-3.5 text-[14.5px] leading-[1.6] text-[#4c5a60]">
            Toggle the sections your business needs, select a crafted layout per
            section, fill in plain forms, and publish immediately.
          </p>
        </div>

        {/* Floating Alfonso-style Workspace Card */}
        <div className="my-8 rounded-[14px] border border-[#d6e1e5] bg-[#fdfefc] shadow-[0_22px_55px_-22px_rgba(26,32,35,0.14)] overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#e5eaeb] bg-[#f5f7f5] px-4 py-2.5">
            <span className="text-xs font-medium text-[#242e34]">
              Page structure{" "}
              <span className="text-[#6a777e]">/ Atelier Kanso</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#e7ef95] px-2 py-0.5 text-[10.5px] font-semibold text-[#1a2023]">
              <Globe className="h-3 w-3" />
              foliopage.co/atelier-kanso
            </span>
          </div>

          <div className="p-6 space-y-4">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#e5eaeb]">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#6a777e]">
                  SPATIAL ARCHITECTURE · ZURICH
                </p>
                <h3 className="mt-1 text-xl font-medium tracking-[-0.03em] text-[#1a2023]">
                  Atelier Kanso
                </h3>
                <p className="mt-1 text-xs text-[#5d686d] leading-relaxed">
                  Residential renovations, custom oak millwork, and private
                  material consultation.
                </p>
              </div>
              <span className="shrink-0 rounded-[7px] bg-[#1a2023] px-3 py-1.5 text-xs font-medium text-[#fefefb]">
                Inquire
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { num: "01", title: "Services", layout: "Ruled list" },
                { num: "02", title: "Showcase", layout: "2-col cards" },
                { num: "03", title: "Client FAQ", layout: "Accordion" },
              ].map((sec, idx) => (
                <div
                  key={sec.num}
                  className={
                    idx === 0
                      ? "rounded-[10px] border border-[#b8d8ef] bg-[#daecf8]/65 p-3"
                      : "rounded-[10px] border border-[#e5eaeb] bg-[#f7f9f7] p-3"
                  }
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-[#5d686d]">
                      {sec.num}
                    </span>
                    <Check className="h-3 w-3 text-[#315a41] stroke-[2.2]" />
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-[#1a2023]">
                    {sec.title}
                  </p>
                  <p className="text-[11px] text-[#5d686d]">{sec.layout}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-5 text-xs text-[#4c5a60]">
          <span>8 modular sections</span>
          <span>·</span>
          <span>Multiple layouts per block</span>
          <span>·</span>
          <span>Mobile-ready by default</span>
        </div>
      </aside>
    </div>
  );
}
