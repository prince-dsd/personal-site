import type { Metadata, Viewport } from "next";
// @ts-expect-error Next.js processes global CSS imports at build time.
import "./globals.css";
import RevealObserver from "./RevealObserver";

export const metadata: Metadata = {
  title: "Prince Kumar · Full‑stack software engineer focused on backend and systems",
  description:
    "He is a full-stack software engineer with ~7 years building B2B SaaS and streaming systems. He is experienced in backend architecture, performance tuning…",
  robots: { index: false },
  openGraph: { type: "profile", title: "Prince Kumar · Full‑stack software engineer focused on backend and systems" },
};
export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <RevealObserver />
        {children}
      </body>
    </html>
  );
}
