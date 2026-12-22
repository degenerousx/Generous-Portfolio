import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { PageDissolve, SectionScroll } from "@/components/motion";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: "700", variable: "--font-space-grotesk" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: "500", variable: "--font-plex-mono" });

const description =
  "GENEROUS is a Web Developer and Digital Product Builder who designs and develops websites, web applications, and practical digital solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Generous Portfolio | Web, Application & Mobile Developer", template: "%s | Generous Portfolio" },
  description,
  openGraph: { type: "website", siteName: "Generous Portfolio", description },
};

export const viewport: Viewport = { themeColor: "#100e19", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${spaceGrotesk.variable} ${plexMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-[60] rounded-[8px] bg-signal px-[16px] py-[12px] text-[14px] font-semibold text-ink focus:not-sr-only focus:fixed focus:top-[12px] focus:left-[12px]"
        >
          Skip to content
        </a>
        <PageDissolve>{children}</PageDissolve>
        <SectionScroll />
      </body>
    </html>
  );
}
