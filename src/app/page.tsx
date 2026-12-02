import Link from "next/link";
import Brand from "@/components/Brand";
import Container from "@/components/Container";
import ChatTicket from "@/components/ChatTicket";
import Faq, { type FaqItem } from "@/components/Faq";
import HeroBackdrop from "@/components/HeroBackdrop";
import PointerEffects from "@/components/PointerEffects";
import RealizationsCarousel from "@/components/Realizations";
import StepsRail from "@/components/StepsRail";
import StickyCta from "@/components/StickyCta";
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

/* Styles de boutons partagés (les effets .cta et .cta-breathe sont dans globals.css). */
const BTN_PRIMARY =
  "cta inline-flex items-center justify-center gap-2 rounded-xl bg-[hsl(var(--jbs-yellow))] px-6 py-3.5 text-sm font-semibold text-black shadow-[0_0_0_1px_rgba(251,191,36,0.4),0_20px_60px_-20px_rgba(251,191,36,0.5)]";
const BTN_GHOST =
  "cta inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-white/90 backdrop-blur hover:bg-white/10";
const CARD =
  "spot lift relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur";

/* Variable CSS passée en style (retard d'animation, cible d'un compteur). */
const v = (vars: Record<string, string | number>) => vars as React.CSSProperties;

export default function Home() {
  return (
    <div>
      <PointerEffects />
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <Methodology />
        <Values />
        <Realizations />
        <LinkedInBridge />
        <FaqSection />
        <TicketSection />
        <ContactSection />
      </main>
      <StickyCta phoneHref={PHONE_HREF} phoneLabel={PHONE_DISPLAY} />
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

/* Icônes au trait, même graisse partout. */
function Icon({ children, className = "h-5 w-5" }: { children: React.ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}
const ICONS = {
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  cube: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
      <path d="M12 12l8-4.5M12 12L4 7.5M12 12v9" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3M8 11h6M11 8v6" />
    </>
  ),
  sparkles: (
    <>
      <path d="M11 3l2 5.5L18.5 10 13 12l-2 5.5L9 12 3.5 10 9 8.5 11 3z" />
      <path d="M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />
    </>
  ),
  flow: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <path d="M6.5 10v4.5A2.5 2.5 0 009 17h5M17.5 14V9.5A2.5 2.5 0 0015 7h-5" />
    </>
  ),
  radar: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <path d="M12 12l6.2-6.2" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 12.5l9 5 9-5M3 17l9 5 9-5" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};

/* ─────────────────────────────  HEADER  ───────────────────────────── */

function SiteHeader() {
  const navLink = "rounded-xl px-3 py-2 text-sm text-white/70 transition hover:text-white";
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <Container>
        <div className="flex items-center justify-between gap-3 py-3.5">
          <Brand />
          <nav aria-label="Navigation principale" className="flex flex-none items-center gap-2">
            <a href="#services" className={`hidden lg:inline-block ${navLink}`}>
              Services
            </a>
            <a href="#methode" className={`hidden md:inline-block ${navLink}`}>
              Méthode
            </a>
            <a href="#realisations" className={`hidden md:inline-block ${navLink}`}>
              Réalisations
            </a>
            <a href="#contact" className={`hidden md:inline-block ${navLink}`}>
              Contact
            </a>
            {/* Sur mobile le numéro ne tient pas à côté du nom : « Appeler », puis l'icône seule sous 380 px. */}
            <a
              href={PHONE_HREF}
              aria-label={`Appeler le ${PHONE_DISPLAY}`}
              className="cta inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[hsl(var(--jbs-yellow))] px-3.5 py-2 text-sm font-semibold text-black sm:px-4"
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

/* Tout le mouvement du héros est en CSS : la bulle, le titre qui fait sa mise au point, les signaux de la grille.
   Rien n'attend le JavaScript, sauf la lumière sous le curseur (PointerEffects). */
function Hero() {
  const count = PRODUCTS.length;
  return (
    <section data-spot="hero" className="relative pt-12 md:pt-20">
      <HeroBackdrop />
      <Container>
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* La bulle : les trois temps de l'offre, qui s'éclairent tour à tour, sous un liseré de lumière. */}
          <p className="hero-in bubble bubble-live gap-2.5 px-4 py-2 text-[13px] font-medium sm:gap-3.5 sm:px-5 sm:py-2.5 sm:text-sm">
            <span className="word-lit" style={v({ "--d": "0.8s" })}>
              Audit
            </span>
            <BubbleDot />
            <span className="word-lit" style={v({ "--d": "3s" })}>
              Stratégie
            </span>
            <BubbleDot />
            <span className="word-lit" style={v({ "--d": "5.2s" })}>
              IA sur-mesure
            </span>
          </p>

          <h1 className="mt-7 text-[clamp(1.75rem,8.2vw,2.5rem)] font-medium leading-[1.1] sm:text-[min(3.75rem,calc((100vw-3rem)/13.4))]">
            <span className="focus-in">
              Des solutions <span className="whitespace-nowrap">sur-mesure</span>
            </span>{" "}
            <span className="focus-in" style={v({ "--d": "0.1s" })}>
              <span className="title-sheen">pour décider mieux,</span>
            </span>{" "}
            <span className="focus-in" style={v({ "--d": "0.2s" })}>
              <span className="title-sheen">livrer plus vite.</span>
            </span>
          </h1>

          <p className="hero-in mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/65 md:text-lg" style={v({ "--d": "0.3s" })}>
            J&apos;audite votre activité, j&apos;identifie les leviers d&apos;impact, puis je conçois
            et déploie la solution stratégique ou technologique qui résout votre problème.
            Aucun template, uniquement de l&apos;ingénierie sur-mesure.
          </p>

          <div id="hero-cta" className="hero-in mt-9 flex flex-wrap items-center justify-center gap-3" style={v({ "--d": "0.4s" })}>
            <a href={PHONE_HREF} className={`${BTN_PRIMARY} cta-breathe`}>
              <PhoneIcon />
              Appeler : {PHONE_DISPLAY}
            </a>
            <a href="#ticket" className={`group ${BTN_GHOST}`}>
              Décrire mon besoin en 30 s
              <Icon className="h-4 w-4 transition-transform group-hover:translate-x-0.5">{ICONS.arrow}</Icon>
            </a>
          </div>
          <p className="hero-in mt-4 text-sm text-white/55" style={v({ "--d": "0.48s" })}>
            30 min d&apos;audit offertes, sans engagement.
          </p>

          {/* Trois repères, chacun dans sa bulle ; les chiffres comptent à l'arrivée. */}
          <ul className="hero-in mt-12 grid w-full grid-cols-1 gap-3 sm:grid-cols-3 md:mt-14" style={v({ "--d": "0.58s" })}>
            <Kpi icon={ICONS.bolt} label="Premier livrable">
              <Count to={72} /> h à <Count to={7} /> j
            </Kpi>
            <Kpi icon={ICONS.clock} label="Audit stratégique">
              <Count to={30} /> min offertes
            </Kpi>
            <Kpi icon={ICONS.cube} label="Conçus et lancés">
              <Count to={count} /> produits
            </Kpi>
          </ul>

          {/* Ruban des réalisations : les noms défilent, un clic mène aux cartes. */}
          <a
            href="#realisations"
            aria-label={`Voir les ${count} réalisations`}
            className="hero-in marquee mt-9 block w-full py-2"
            style={v({ "--d": "0.7s" })}
          >
            <div className="marquee-track">
              {[0, 1].map((k) => (
                <ul key={k} aria-hidden="true" className="flex flex-none items-center">
                  {PRODUCTS.map((p) => (
                    <li key={p.name} className="flex items-center font-display text-base font-medium text-white/40 transition-colors hover:text-white/80 md:text-lg">
                      <span className="px-6 md:px-8">{p.name}</span>
                      <span className="h-1.5 w-1.5 rotate-45 bg-[hsl(var(--jbs-yellow))]/60" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </a>
        </div>
      </Container>
    </section>
  );
}

function BubbleDot() {
  return <span aria-hidden="true" className="h-1 w-1 flex-none rounded-full bg-[hsl(var(--jbs-yellow))]" />;
}

/* Chiffre qui compte jusqu'à sa valeur (CSS seul) ; la valeur réelle reste dans le texte pour les lecteurs d'écran. */
function Count({ to }: { to: number }) {
  return (
    <>
      <span className="sr-only">{to}</span>
      <span aria-hidden="true" className="count" style={v({ "--to": to, "--d": "0.9s" })} />
    </>
  );
}

function Kpi({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li
      data-spot
      className="spot lift flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] px-5 py-4 text-left backdrop-blur sm:flex-col sm:gap-3.5 sm:px-4 sm:py-6 sm:text-center"
    >
      <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-[hsl(var(--jbs-yellow))]/10 text-[hsl(var(--jbs-yellow))] ring-1 ring-[hsl(var(--jbs-yellow))]/25">
        <Icon>{icon}</Icon>
      </span>
      <span className="block">
        <span className="block font-display text-xl font-medium md:text-[1.375rem]">{children}</span>
        <span className="mt-0.5 block text-sm text-white/55">{label}</span>
      </span>
    </li>
  );
}

/* ─────────────────────────────  TITRE DE SECTION  ───────────────────────────── */

function SectionHeading({ label, title, children }: { label: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span className="bubble px-3.5 py-1.5 text-xs font-medium text-[hsl(var(--jbs-yellow))]">{label}</span>
      <h2 className="mt-5 text-balance text-[1.75rem] font-medium leading-[1.15] md:text-[2.625rem]">{title}</h2>
      {children && (
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/65">{children}</p>
      )}
    </div>
  );
}

/* ─────────────────────────────  SERVICES  ───────────────────────────── */

/* Garde « sur-mesure » d'un seul tenant quand un titre passe à la ligne. */
function keepTogether(text: string) {
  const [before, after] = text.split("sur-mesure");
  if (after === undefined) return text;
  return (
    <>
      {before}
      <span className="whitespace-nowrap">sur-mesure</span>
      {after}
    </>
  );
}

/* Textes repris des services déclarés dans les données structurées (layout.tsx). */
const SERVICES = [
  {
    icon: ICONS.search,
    title: "Audit stratégique",
    desc: "Immersion dans votre activité, cartographie des flux, diagnostic 360°, analyse de la stack, risques et opportunités. Un livrable qui permet de décider rapidement.",
    tag: "Point de départ de chaque mission",
  },
  {
    icon: ICONS.sparkles,
    title: "Agent IA sur-mesure",
    desc: "Agents conversationnels et workflows IA adaptés à votre métier : RAG, intégrations applicatives, fine-tuning si nécessaire.",
  },
  {
    icon: ICONS.flow,
    title: "Automatisation de processus",
    desc: "Orchestration de processus, ETL/ELT, intégrations API, mix no-code et code pour fiabiliser et accélérer vos opérations.",
  },
  {
    icon: ICONS.radar,
    title: "Audit GEO",
    desc: "Votre visibilité dans les IA génératives (ChatGPT, Claude, Perplexity, Gemini) mesurée, des recommandations actionnables, un plan d'action priorisé.",
  },
  {
    icon: ICONS.layers,
    title: "Produit digital sur-mesure",
    desc: "Du prototype à la production : SaaS, outil interne, site premium, application web. UI/UX, base de données, IA, intégrations.",
  },
];

function Services() {
  return (
    <section id="services" className="relative mt-28 scroll-mt-24 md:mt-36">
      <Container>
        <MotionReveal>
          <SectionHeading label="Services" title="Ce que je prends en charge.">
            Cinq terrains d&apos;intervention. Chaque mission commence par un audit et se juge
            à son retour sur investissement.
          </SectionHeading>
        </MotionReveal>

        <MotionStagger className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6">
          {SERVICES.map((s, i) => (
            <MotionItem key={s.title} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
              <div data-spot className={`${CARD} group p-7 md:p-8`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-[hsl(var(--jbs-blue))]/15 text-[#9dbcff] ring-1 ring-[hsl(var(--jbs-blue))]/35 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <Icon className="h-6 w-6">{s.icon}</Icon>
                  </span>
                  {s.tag && (
                    <span className="bubble px-3 py-1 text-[11px] font-medium text-[hsl(var(--jbs-yellow))]">{s.tag}</span>
                  )}
                </div>
                <h3 className="mt-6 text-balance text-[1.375rem] font-medium">{keepTogether(s.title)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{s.desc}</p>
              </div>
            </MotionItem>
          ))}
        </MotionStagger>

        <MotionReveal>
          <div className="mt-5 flex flex-col items-center justify-between gap-5 rounded-3xl border border-white/10 bg-gradient-to-r from-[hsl(var(--jbs-yellow))]/[0.07] via-white/[0.02] to-[hsl(var(--jbs-blue))]/[0.08] px-7 py-6 text-center backdrop-blur md:flex-row md:px-8 md:text-left">
            <p className="text-pretty text-base text-white/80">
              Votre besoin n&apos;entre dans aucune de ces cases ? Le sur-mesure commence souvent là.
            </p>
            <div className="flex flex-none flex-wrap justify-center gap-3">
              <a href="#ticket" className={BTN_GHOST}>
                Décrire mon besoin
              </a>
              <a href={PHONE_HREF} className={BTN_PRIMARY}>
                <PhoneIcon />
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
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
          <SectionHeading label="Méthode" title="Trois étapes. Aucune improvisation.">
            Une démarche structurée pour transformer un besoin flou en livrable précis,
            utile, et mesurable. Vous décidez à chaque étape.
          </SectionHeading>
        </MotionReveal>

        <div className="mt-14">
          <StepsRail count={steps.length} />
          <MotionStagger className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {steps.map((s) => (
              <MotionItem key={s.n}>
                <StepCard {...s} />
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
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
    <div data-spot className={`${CARD} group p-7`}>
      {/* subtle top accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--jbs-blue))]/40 to-transparent" />

      <div className="flex items-center justify-between">
        <span className="bubble px-3 py-1 text-xs font-medium text-[hsl(var(--jbs-yellow))]">Étape {n}</span>
        <div
          aria-hidden="true"
          className="font-display text-5xl font-semibold leading-none text-white/[0.07] transition-colors duration-300 group-hover:text-[hsl(var(--jbs-yellow))]/25"
        >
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
          <SectionHeading label="Valeurs" title="Ce qui guide chaque mission." />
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
  const labelClass = accent === "blue" ? "text-[#9dbcff]" : "text-[hsl(var(--jbs-yellow))]";

  return (
    <div data-spot className="spot lift relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur md:p-10">
      <div className={`pointer-events-none absolute -top-32 right-0 h-64 w-64 rounded-full bg-gradient-to-br ${accentClass} to-transparent blur-3xl`} />

      <span className={`bubble px-3 py-1 text-xs font-medium ${labelClass}`}>{eyebrow}</span>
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
          <SectionHeading label="Réalisations" title="Des produits livrés, pas des slides.">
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
            data-spot
            className="spot group relative flex flex-col items-start gap-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[hsl(var(--jbs-blue))]/10 via-white/[0.02] to-white/[0.02] p-8 backdrop-blur transition hover:border-white/20 md:flex-row md:items-center md:justify-between md:p-10"
          >
            <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-[hsl(var(--jbs-blue))]/20 blur-3xl transition-opacity group-hover:opacity-80" />

            <div className="relative max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#0A66C2]/15 ring-1 ring-[#0A66C2]/40">
                  <LinkedInIcon className="h-5 w-5 text-[#70B5F9]" />
                </div>
                <div className="text-sm font-medium text-white/60">Aller plus loin</div>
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

/* ─────────────────────────────  QUESTIONS FRÉQUENTES  ───────────────────────────── */

/* Mêmes faits que la FAQ des données structurées (layout.tsx), dits à la première personne. */
const FAQ: FaqItem[] = [
  {
    q: "À qui s'adressent vos services ?",
    a: "Aux dirigeants de PME, d'ETI et de scale-ups qui veulent intégrer l'IA dans leur activité, automatiser des processus ou lancer un produit digital sur-mesure. Pas de template : chaque mission est unique et orientée ROI mesurable.",
  },
  {
    q: "Comment se déroule une mission ?",
    a: "En trois étapes. L'audit : immersion, cartographie des flux, diagnostic 360°, analyse de la stack. L'identification : isolation des points de friction, priorisation des leviers d'impact, roadmap actionnable. La mise en œuvre : conception et livraison de la solution sur-mesure, itérations, mise en production. Vous décidez à chaque étape.",
  },
  {
    q: "Quel délai pour un premier livrable ?",
    a: "Entre 72 heures et 7 jours après le cadrage initial, selon la complexité de la mission.",
  },
  {
    q: "Le premier échange est-il payant ?",
    a: "Non. Le premier échange téléphonique est gratuit : 30 minutes pour comprendre votre contexte et voir si nous pouvons travailler ensemble, sans engagement.",
  },
  {
    q: "Travaillez-vous à distance ?",
    a: "Oui. Jungle.Block Solutions est basé à Bayonne, en Nouvelle-Aquitaine, et intervient à distance partout en France et en Europe francophone.",
  },
  {
    q: "Pouvez-vous améliorer ma visibilité dans les IA génératives ?",
    a: "Oui. J'ai conçu Agentable, un outil d'audit GEO automatisé pour PME françaises, et j'accompagne les marques pour améliorer leur visibilité dans ChatGPT, Claude, Perplexity et Gemini : audits, recommandations et plans d'action.",
  },
];

function FaqSection() {
  return (
    <section id="faq" className="mt-32 scroll-mt-24 md:mt-40">
      <Container>
        <MotionReveal>
          <SectionHeading label="Questions fréquentes" title="Ce qu'on me demande avant de démarrer." />
        </MotionReveal>
        <MotionReveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-3xl">
            <Faq items={FAQ} />
          </div>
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
          <SectionHeading label="Cadrage rapide" title="Décrivez votre besoin en 30 secondes.">
            Trois questions, un ticket clair, une prochaine étape. Idéal si vous voulez
            avancer sans encore décrocher le téléphone.
          </SectionHeading>
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-white/10 bg-white/[0.03] p-2 shadow-[0_40px_120px_-60px_rgba(37,99,235,0.8)] backdrop-blur md:p-3">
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
  return (
    <section id="contact" className="mt-32 scroll-mt-24 pb-24 md:mt-40">
      <Container>
        <MotionReveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-white/[0.02] p-8 backdrop-blur sm:p-10 md:p-14">
            <div className="halo-b pointer-events-none absolute -top-32 -left-20 h-72 w-72 rounded-full bg-[hsl(var(--jbs-yellow))]/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-[hsl(var(--jbs-blue))]/20 blur-3xl" />

            <div className="relative">
              <span className="bubble px-3.5 py-1.5 text-xs font-medium text-[hsl(var(--jbs-yellow))]">Contact</span>
              <h2 className="mt-5 text-[1.75rem] font-medium leading-[1.15] md:text-[2.625rem]">
                On en discute ?
              </h2>
              <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/70">
                Un appel pour comprendre votre contexte et identifier si nous pouvons travailler
                ensemble. Aucun engagement, juste une conversation utile.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href={PHONE_HREF} className={`${BTN_PRIMARY} cta-breathe`}>
                  <PhoneIcon />
                  {PHONE_DISPLAY}
                </a>
                <a href={`mailto:${EMAIL}`} className={BTN_GHOST}>
                  <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M4 4h16v16H4z" /><path d="M4 4l8 8 8-8" />
                  </svg>
                  {EMAIL}
                </a>
                <a href={LINKEDIN_COMPANY} target="_blank" rel="noopener noreferrer" className={BTN_GHOST}>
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
