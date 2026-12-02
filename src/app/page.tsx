import Link from "next/link";
import Brand from "@/components/Brand";
import Container from "@/components/Container";
import ChatTicket from "@/components/ChatTicket";
import HeroBackdrop from "@/components/HeroBackdrop";
import RealizationsCarousel from "@/components/Realizations";
import { PRODUCTS } from "@/components/products";
import { MotionReveal, MotionStagger, MotionItem } from "@/components/MotionReveal";

const PHONE_DISPLAY = "06 81 28 54 33";
const PHONE_HREF = "tel:+33681285433";
const LINKEDIN_COMPANY = "https://www.linkedin.com/company/jungle-block-solutions";
const EMAIL = "fnr.vincent.pro@gmail.com";
const CUIBONO_URL = "https://www.cuibono.io";
const IMBRIN_URL = "https://imbrin.fr";
const SCANOTOP_URL = "https://scanotop.fr";
const CUIBONO_JURIDIQUE = "https://www.cuibono.io/juridique";

export default function Home() {
  return (
    <div>
      <SiteHeader />
      <main>
        <Hero />
        <Methodology />
        <Values />
        <Realizations />
        <LinkedInBridge />
        <TicketSection />
        <ContactSection />
      </main>
    </div>
  );
}

/* ─────────────────────────────  ICÔNES  ───────────────────────────── */

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.57.57 1 1 0 011 1v3.5a1 1 0 01-1 1C10.85 21.01 2.99 13.15 2.99 3.5a1 1 0 011-1H7.5a1 1 0 011 1 11.36 11.36 0 00.57 3.57 1 1 0 01-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ─────────────────────────────  HEADER  ───────────────────────────── */

function SiteHeader() {
  const navLink = "hidden rounded-xl px-3 py-2 text-sm text-white/70 transition hover:text-white md:inline-block";
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <Container>
        <div className="flex items-center justify-between gap-3 py-3.5">
          <Brand />
          <nav aria-label="Navigation principale" className="flex flex-none items-center gap-2">
            <a href="#methode" className={navLink}>
              Méthode
            </a>
            <a href="#realisations" className={navLink}>
              Réalisations
            </a>
            <a href="#contact" className={navLink}>
              Contact
            </a>
            {/* Sur mobile le numéro ne tient pas à côté du nom : « Appeler », puis l'icône seule sous 380 px. */}
            <a
              href={PHONE_HREF}
              aria-label={`Appeler le ${PHONE_DISPLAY}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[hsl(var(--jbs-yellow))] px-3.5 py-2 text-sm font-semibold text-black transition hover:brightness-95 sm:px-4"
            >
              <PhoneIcon />
              <span className="max-[379px]:hidden sm:hidden">Appeler</span>
              <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
            </a>
          </nav>
        </div>
      </Container>
    </header>
  );
}

/* ─────────────────────────────  HERO  ───────────────────────────── */

/* Le titre s'affiche tout de suite (c'est le plus grand élément de l'écran) ; le reste entre en fondu, en CSS. */
function Hero() {
  return (
    <section className="relative pt-16 md:pt-24">
      <HeroBackdrop />
      <Container>
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <h1 className="text-[clamp(1.75rem,8.2vw,2.5rem)] font-medium leading-[1.1] sm:text-[min(3.75rem,calc((100vw-3rem)/13.4))]">
            Des solutions <span className="whitespace-nowrap">sur-mesure</span>
            <br />
            <span className="text-white/70">
              pour décider mieux, <br className="hidden sm:block" />
              livrer plus vite.
            </span>
          </h1>

          <p
            className="hero-in mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/65 md:text-lg"
            style={{ ["--d" as string]: "0.1s" }}
          >
            J&apos;audite votre activité, j&apos;identifie les leviers d&apos;impact, puis je conçois
            et déploie la solution stratégique ou technologique qui résout votre problème.
            Aucun template, uniquement de l&apos;ingénierie sur-mesure.
          </p>

          <div
            className="hero-in mt-9 flex flex-wrap items-center justify-center gap-3"
            style={{ ["--d" as string]: "0.2s" }}
          >
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 rounded-xl bg-[hsl(var(--jbs-yellow))] px-6 py-3 text-sm font-semibold text-black shadow-[0_0_0_1px_rgba(251,191,36,0.4),0_20px_60px_-20px_rgba(251,191,36,0.5)] transition hover:brightness-95"
            >
              <PhoneIcon />
              Appeler : {PHONE_DISPLAY}
            </a>
            <a
              href="#methode"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white/85 backdrop-blur transition hover:bg-white/10"
            >
              Voir la méthode
            </a>
          </div>

          {/* Audit, Stratégie, IA sur-mesure : les trois temps de l'offre, chacun avec son repère chiffré. */}
          <div
            className="hero-in mt-14 w-full rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur md:mt-16"
            style={{ ["--d" as string]: "0.3s" }}
          >
            <dl className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <Pillar word="Audit" fact="30 min offerts" />
              <Pillar word="Stratégie" fact="Leviers d'impact priorisés" />
              <Pillar word="IA sur-mesure" fact="Premier livrable en 72 h à 7 j" />
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Pillar({ word, fact }: { word: string; fact: string }) {
  return (
    <div className="px-5 py-5 text-center sm:py-6 md:py-7">
      <dt className="font-display text-[1.375rem] font-medium md:text-[1.625rem]">
        <span aria-hidden="true" className="mx-auto mb-3.5 block h-px w-7 bg-[hsl(var(--jbs-yellow))]" />
        {word}
      </dt>
      <dd className="mt-1.5 text-sm text-white/60">{fact}</dd>
    </div>
  );
}

/* ─────────────────────────────  TITRE DE SECTION  ───────────────────────────── */

function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="text-xs uppercase tracking-[0.22em] text-[hsl(var(--jbs-yellow))]/80">{eyebrow}</div>
      <h2 className="mt-4 text-balance text-[1.75rem] font-medium leading-[1.15] md:text-[2.625rem]">
        {title}
      </h2>
      {children && (
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/65">{children}</p>
      )}
    </div>
  );
}

/* ─────────────────────────────  MÉTHODE  ───────────────────────────── */

function Methodology() {
  const steps = [
    {
      n: "01",
      title: "Audit",
      desc: "Je m'immerge dans votre activité, vos flux et votre stack pour comprendre vos enjeux réels.",
      bullets: ["Cartographie", "Diagnostic 360°", "Risques & opportunités"],
    },
    {
      n: "02",
      title: "Identification",
      desc: "J'isole les points de friction et identifie les leviers d'impact prioritaires sur le ROI.",
      bullets: ["Priorisation", "Hypothèses business", "Roadmap actionnable"],
    },
    {
      n: "03",
      title: "Mise en œuvre",
      desc: "Je conçois et livre la solution sur-mesure : IA, automatisation, produit digital, intégrations.",
      bullets: ["Build rapide", "Itérations", "Mise en production"],
    },
  ];

  return (
    <section id="methode" className="relative mt-32 scroll-mt-24 md:mt-40">
      <Container>
        <MotionReveal>
          <SectionHeading eyebrow="Méthode" title="Trois étapes. Aucune improvisation.">
            Une démarche structurée pour transformer un besoin flou en livrable précis,
            utile, et mesurable. Vous décidez à chaque étape.
          </SectionHeading>
        </MotionReveal>

        <MotionStagger className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <MotionItem key={s.n}>
              <StepCard {...s} />
            </MotionItem>
          ))}
        </MotionStagger>
      </Container>
    </section>
  );
}

function StepCard({
  n,
  title,
  desc,
  bullets,
}: {
  n: string;
  title: string;
  desc: string;
  bullets: string[];
}) {
  return (
    <div className="lift group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-7 backdrop-blur">
      {/* subtle top accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--jbs-blue))]/40 to-transparent" />

      <div className="flex items-baseline justify-between">
        <div className="font-mono text-xs tracking-[0.2em] text-[hsl(var(--jbs-yellow))]/80">
          ÉTAPE {n}
        </div>
        <div aria-hidden="true" className="font-display text-5xl font-semibold leading-none text-white/[0.06] transition group-hover:text-white/[0.10]">
          {n}
        </div>
      </div>

      <h3 className="mt-4 text-[1.375rem] font-medium">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/70">{desc}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {bullets.map((b) => (
          <span
            key={b}
            className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[11px] text-white/65"
          >
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────  VALEURS  ───────────────────────────── */

function Values() {
  return (
    <section className="mt-32 md:mt-40">
      <Container>
        <MotionReveal>
          <SectionHeading eyebrow="Valeurs" title="Ce qui guide chaque mission." />
        </MotionReveal>

        <MotionStagger className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          <MotionItem>
            <ValueCard
              eyebrow="Sur-mesure"
              title="Pas de template, jamais."
              desc="Chaque mission est unique. Je refuse les solutions copiées-collées. Je passe du temps à comprendre votre contexte avant de proposer quoi que ce soit, puis je conçois des solutions innovantes qui répondent précisément à vos enjeux."
              points={[
                "Diagnostic propre à votre contexte",
                "Architecture pensée pour vous",
                "Recommandations défendables",
              ]}
              accent="blue"
            />
          </MotionItem>
          <MotionItem>
            <ValueCard
              eyebrow="ROI mesurable"
              title="L’impact business avant la techno."
              desc="J’aime réfléchir et mettre en œuvre, mais seulement si l’impact est mesurable. Pas de techno pour la techno. Chaque décision est justifiée par son retour sur investissement attendu, et chaque livrable s’évalue contre des indicateurs concrets."
              points={[
                "Hypothèses business explicites",
                "Indicateurs définis dès le cadrage",
                "Itérations guidées par la donnée",
              ]}
              accent="yellow"
            />
          </MotionItem>
        </MotionStagger>
      </Container>
    </section>
  );
}

function ValueCard({
  eyebrow,
  title,
  desc,
  points,
  accent,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  points: string[];
  accent: "blue" | "yellow";
}) {
  const accentClass =
    accent === "blue"
      ? "from-[hsl(var(--jbs-blue))]/30 via-transparent"
      : "from-[hsl(var(--jbs-yellow))]/25 via-transparent";
  const dotClass = accent === "blue" ? "bg-[hsl(var(--jbs-blue))]" : "bg-[hsl(var(--jbs-yellow))]";

  return (
    <div className="lift relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur md:p-10">
      <div className={`pointer-events-none absolute -top-32 right-0 h-64 w-64 rounded-full bg-gradient-to-br ${accentClass} to-transparent blur-3xl`} />

      <div className="text-xs uppercase tracking-[0.22em] text-white/55">{eyebrow}</div>
      <h3 className="mt-4 text-xl font-medium md:text-[1.375rem]">{title}</h3>
      <p className="mt-5 text-sm leading-relaxed text-white/70 md:text-base">{desc}</p>

      <ul className="mt-7 space-y-3">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-3 text-sm text-white/80">
            <span className={`mt-1.5 h-1.5 w-1.5 flex-none rounded-full ${dotClass}`} />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─────────────────────────────  RÉALISATIONS  ───────────────────────────── */

/* Les cartes sont dans src/components/products.ts, le carrousel dans src/components/Realizations.tsx. */
const COUNT_WORDS = ["zéro", "une", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze"];

function Realizations() {
  // Le nombre annoncé suit la liste des cartes : il ne peut plus s'en écarter.
  const count = COUNT_WORDS[PRODUCTS.length] ?? String(PRODUCTS.length);
  return (
    <section id="realisations" className="mt-32 scroll-mt-24 md:mt-40">
      <Container>
        <MotionReveal>
          <SectionHeading eyebrow="Réalisations" title="Des produits livrés, pas des slides.">
            Au-delà des missions clients, j&apos;ai conçu et lancé mes propres produits.
            Voici {count} preuves concrètes de ma capacité à passer de l&apos;idée au produit en production.
          </SectionHeading>
        </MotionReveal>

        <MotionReveal>
          <RealizationsCarousel />
        </MotionReveal>
      </Container>
    </section>
  );
}

/* ─────────────────────────────  LINKEDIN BRIDGE  ───────────────────────────── */

function LinkedInBridge() {
  return (
    <section className="mt-20 md:mt-24">
      <Container>
        <MotionReveal>
          <a
            href={LINKEDIN_COMPANY}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col items-start gap-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[hsl(var(--jbs-blue))]/10 via-white/[0.02] to-white/[0.02] p-8 backdrop-blur transition hover:border-white/20 md:flex-row md:items-center md:justify-between md:p-10"
          >
            <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-[hsl(var(--jbs-blue))]/20 blur-3xl transition-opacity group-hover:opacity-80" />

            <div className="relative max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#0A66C2]/15 ring-1 ring-[#0A66C2]/40">
                  <LinkedInIcon className="h-5 w-5 text-[#70B5F9]" />
                </div>
                <div className="text-xs uppercase tracking-[0.22em] text-white/55">
                  Aller plus loin
                </div>
              </div>
              <h3 className="mt-4 text-balance text-xl font-medium md:text-2xl">
                Découvrez le détail des missions et de l&apos;expertise sur LinkedIn.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65 md:text-base">
                Cas d&apos;usage IA, retours d&apos;expérience, publications stratégiques :
                la page entreprise complète ce que ce site ne peut pas dire.
              </p>
            </div>

            <div className="relative shrink-0">
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/90 transition group-hover:bg-white/10">
                Voir la page LinkedIn
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </div>
          </a>
        </MotionReveal>
      </Container>
    </section>
  );
}

/* ─────────────────────────────  TICKET  ───────────────────────────── */

function TicketSection() {
  return (
    <section id="ticket" className="mt-32 scroll-mt-24 md:mt-40">
      <Container>
        <MotionReveal>
          <SectionHeading eyebrow="Cadrage rapide" title="Décrivez votre besoin en 30 secondes.">
            Trois questions, un ticket clair, une prochaine étape. Idéal si vous voulez
            avancer sans encore décrocher le téléphone.
          </SectionHeading>
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-white/10 bg-white/[0.03] p-2 backdrop-blur md:p-3">
            <ChatTicket recipientEmail={EMAIL} />
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}

/* ─────────────────────────────  CONTACT  ───────────────────────────── */

function ContactSection() {
  const footLink = "transition hover:text-white/80";
  const outlineButton =
    "inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10";
  return (
    <section id="contact" className="mt-32 scroll-mt-24 pb-24 md:mt-40">
      <Container>
        <MotionReveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-white/[0.02] p-8 backdrop-blur sm:p-10 md:p-14">
            <div className="pointer-events-none absolute -top-32 -left-20 h-72 w-72 rounded-full bg-[hsl(var(--jbs-yellow))]/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-[hsl(var(--jbs-blue))]/20 blur-3xl" />

            <div className="relative">
              <div className="text-xs uppercase tracking-[0.22em] text-[hsl(var(--jbs-yellow))]/80">
                Contact
              </div>
              <h2 className="mt-4 text-[1.75rem] font-medium leading-[1.15] md:text-[2.625rem]">
                On en discute ?
              </h2>
              <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/70">
                Un appel pour comprendre votre contexte et identifier si nous pouvons travailler
                ensemble. Aucun engagement, juste une conversation utile.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 rounded-xl bg-[hsl(var(--jbs-yellow))] px-6 py-3 text-sm font-semibold text-black shadow-[0_0_0_1px_rgba(251,191,36,0.4),0_20px_60px_-20px_rgba(251,191,36,0.5)] transition hover:brightness-95"
                >
                  <PhoneIcon />
                  {PHONE_DISPLAY}
                </a>
                <a href={`mailto:${EMAIL}`} className={outlineButton}>
                  <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M4 4h16v16H4z" /><path d="M4 4l8 8 8-8" />
                  </svg>
                  {EMAIL}
                </a>
                <a href={LINKEDIN_COMPANY} target="_blank" rel="noopener noreferrer" className={outlineButton}>
                  <LinkedInIcon className="h-4 w-4 flex-none" />
                  Page LinkedIn
                </a>
              </div>

              <footer className="mt-14 border-t border-white/10 pt-6 text-xs text-white/55">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-10">
                  <div>© {new Date().getFullYear()} Jungle.Block Solutions · Entreprise individuelle · SIREN 995 216 090 · Bayonne, France · Éditeur de <a href={CUIBONO_URL} target="_blank" rel="noopener noreferrer" className={footLink}>CuiBono</a>, <a href={SCANOTOP_URL} target="_blank" rel="noopener noreferrer" className={footLink}>Scanotop</a> et <a href={IMBRIN_URL} target="_blank" rel="noopener noreferrer" className={footLink}>Imbrin Research</a></div>
                  <div className="flex flex-none gap-5 whitespace-nowrap">
                    <Link href="/mentions-legales" className={footLink}>Mentions légales</Link>
                    <Link href="/confidentialite" className={footLink}>Confidentialité</Link>
                    <Link href="/cgu" className={footLink}>CGU</Link>
                  </div>
                </div>
                {/* Pour le client CuiBono qui lit CUIBONO sur son relevé. Rien sur Imbrin, qui a sa propre facturation. */}
                <p className="mt-4">
                  CuiBono est édité par Jungle.Block Solutions, SIREN 995&nbsp;216&nbsp;090. Le libellé CUIBONO apparaît sur votre relevé.{" "}
                  <a href={CUIBONO_JURIDIQUE} target="_blank" rel="noopener noreferrer" className="underline decoration-white/25 underline-offset-2 transition hover:text-white/80">www.cuibono.io/juridique</a>
                </p>
              </footer>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
