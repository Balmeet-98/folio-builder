import type { Metadata } from "next";
import localFont from "next/font/local";
import { Toaster } from "sonner";
import "./globals.css";

// Self-hosted so production builds do not download Google Fonts.
const instrumentSans = localFont({
  src: "../fonts/instrument-sans-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-instrument",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono-latin.woff2",
  weight: "400 500",
  style: "normal",
  variable: "--font-code",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  title: {
    default: "Less page building. More presence. — FolioPage",
    template: "%s — FolioPage",
  },
  description:
    "Select the sections your business needs, choose a crafted layout per section, fill in your details, and go live immediately at foliopage.co/your-business.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            classNames: {
              toast:
                "bg-[#fefefb] text-[#1a2023] border border-[#dde3e4] shadow-lg rounded-[10px] font-sans",
              description: "text-[#5d686d]",
            },
          }}
        />
      </body>
    </html>
  );
}
