import { SmoothCursor } from "@/components/shared/smooth-cursor";
import { StackFolder } from "@/components/shared/stack-folder";
import { personalClientConfig } from "@/config/site-client";
import { PortfolioViewNav } from "@/components/portfolio/view-nav";
import { BottomNav } from "@/components/landing/bottom-nav";
import { BackToTop } from "@/components/shared/back-to-top";
import { FrameGutters } from "@/components/shared/frame-gutters";
import { MotionProvider } from "@/components/shared/motion-provider";
import { SiteHeader } from "@/components/shared/site-header";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// The same Latin font assets observed on the live reference, self-hosted so
// development and production builds never depend on Google Fonts requests.
const dmSans = localFont({
  src: "../public/fonts/dm-sans-latin.woff2",
  variable: "--font-sans", weight: "100 1000", display: "swap",
});
const instrumentSerif = localFont({
  src: [
    { path: "../public/fonts/instrument-serif.woff2", style: "normal", weight: "400" },
    { path: "../public/fonts/instrument-serif-italic.woff2", style: "italic", weight: "400" },
  ],
  variable: "--font-instrument-serif", display: "swap",
  adjustFontFallback: "Times New Roman",
});
const geistMono = localFont({
  src: "../public/fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono", weight: "100 900", display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: { default: personalClientConfig.fullName, template: `%s | ${personalClientConfig.fullName}` },
  description: "Tarun Hasija — UI/UX designer and Flutter developer, connecting product design, design systems and production interfaces.",
  icons: { icon: "/favicon.svg" },
  robots: { index: false, follow: false },
};
export const viewport: Viewport = {
  width: "device-width", initialScale: 1, viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`bg-background font-sans ${dmSans.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <head><link rel="preload" as="image" type="image/svg+xml" href="/icons/site-icons.svg" /></head>
      <body className={`${geistMono.variable} antialiased`}>
        <noscript><style>{`.no-js-visible { opacity: 1 !important; transform: none !important; filter: none !important; }`}</style></noscript>
        <ThemeProvider>
          <MotionProvider>
            <TooltipProvider>
              <div data-site-chrome="" className="contents"><SiteHeader /><FrameGutters /></div>
              <div data-site-frame="" className="relative mx-auto w-full max-w-[var(--frame-max-w)]">
                <div data-site-surface="" className="relative w-full border-x bg-muted/20">{children}</div>
                <div data-site-chrome="" className="contents"><BottomNav /><BackToTop /></div>
              </div>
              <PortfolioViewNav />
              <StackFolder />
              <SmoothCursor />
            </TooltipProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
