import Link from "next/link";
import { SITE } from "@/lib/site";
import { signOut } from "./actions";

const nav = [
  { href: "/app", label: "Übersicht" },
  { href: "/app/contacts", label: "Kontakte" },
];

export default function AppLayout({ children }: LayoutProps<"/app">) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <nav className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-3 text-sm">
          <Link href="/" className="font-display font-bold">{SITE.name}</Link>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
              {n.label}
            </Link>
          ))}
          <form action={signOut} className="ml-auto">
            <button className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white">Abmelden</button>
          </form>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">{children}</main>
    </div>
  );
}
