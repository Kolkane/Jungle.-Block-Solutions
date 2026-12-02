import Link from "next/link";
import Brand from "@/components/Brand";

const PAGES = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/confidentialite", label: "Confidentialité" },
  { href: "/cgu", label: "CGU" },
];

/* Cadre commun des pages légales : en-tête avec retour à l'accueil, titre, liens entre les trois pages. */
export default function LegalShell({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-white/10 bg-black/40">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-6 py-3.5">
          <Brand />
          <Link href="/" className="whitespace-nowrap text-sm text-white/70 transition hover:text-white">
            Retour à l&apos;accueil
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-16 text-white md:py-20">
        <h1 className="mb-8 text-[1.75rem] font-medium leading-tight">{title}</h1>
        <div className="space-y-6 text-sm leading-relaxed text-gray-300">{children}</div>
        <nav aria-label="Pages légales" className="mt-14 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-xs text-white/55">
          {PAGES.map((p) => (
            <Link key={p.href} href={p.href} className="transition hover:text-white/80">
              {p.label}
            </Link>
          ))}
        </nav>
      </main>
    </>
  );
}
