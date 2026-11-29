import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "../globals.css";
import { SITE } from "@/lib/site";

// Schriften lokal eingebunden (kein Abruf bei Google Fonts) – wichtig für DSGVO.

export const metadata: Metadata = {
  title: { default: `${SITE.name} – ${SITE.claim}`, template: `%s · ${SITE.name}` },
  description:
    "Newsletter-Tool für kleine Unternehmen: Die KI schlägt jeden Monat fertige Newsletter aus deiner Webseite und deinem Instagram vor. Server in Frankfurt, AVV per Klick.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
