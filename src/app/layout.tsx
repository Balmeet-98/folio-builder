import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  weight: ["400", "500"],
  display: "swap",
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
