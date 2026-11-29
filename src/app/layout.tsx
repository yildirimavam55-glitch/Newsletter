import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

// Schriften lokal eingebunden (kein Abruf bei Google Fonts) – wichtig für DSGVO.

export const metadata: Metadata = {
  title: "Newsletter-SaaS",
  description: "DSGVO-konformes E-Mail-Marketing mit KI-Redakteur",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
