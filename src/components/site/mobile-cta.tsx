"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/** Abschluss-Leiste auf dem Handy: erscheint nach dem ersten Bildschirm. */
export function MobileCta({ label, lang }: { label: string; lang: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-night/95 p-3 backdrop-blur-md transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-hidden={!show}
    >
      <Link
        href={`/login?mode=signup&lang=${lang}`}
        tabIndex={show ? 0 : -1}
        className="block rounded-full bg-gold py-3 text-center font-semibold text-night"
      >
        {label}
      </Link>
    </div>
  );
}
