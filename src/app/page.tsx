import Link from "next/link";
import Explorer from "@/components/Explorer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import TitreSection from "@/components/TitreSection";
import Typewriter from "@/components/Typewriter";
import { competences, experiences, formations, identite, langues, offreFreelance } from "@/data/profil";

const expressions = [
  "des APIs robustes",
  "des moteurs de recherche intelligents",
  "des sites complets",
  "des espaces de gestion sur mesure",
];

const toutesCompetences = Array.from(new Set(competences.flatMap((g) => [...g.pro, ...g.projets])));

const iconesOffre = ["◐", "▦", "✦", "◎"];

export default function Accueil() {
  return (
    <>
      <Header cv={identite.cv} />

      <main>
        {/* Accroche */}
        <section className="relative isolate overflow-hidden">
          <div className="grid-bg absolute inset-0 -z-10 opacity-60" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-b from-transparent to-bg" aria-hidden />
          <div className="blob -z-10 left-[-10%] top-[-10%] h-80 w-80 bg-accent" aria-hidden />
          <div
            className="blob -z-10 right-[-5%] top-[20%] h-72 w-72 bg-pro"
            style={{ animationDelay: "-6s" }}
            aria-hidden
          />

          <div className="mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-6 sm:pb-20 sm:pt-24">
            <p
              className="enter inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 text-sm text-muted backdrop-blur"
              style={{ animationDelay: "0ms" }}
            >
              <span className="pulse h-2 w-2 rounded-full bg-pro" aria-hidden />
              {identite.disponibilite}
            </p>
            <h1
              className="enter mt-5 font-serif text-5xl leading-[1.02] sm:mt-6 sm:text-8xl"
              style={{ animationDelay: "120ms" }}
            >
              {identite.prenom}
              <br />
              <span className="text-gradient">{identite.nom}</span>
            </h1>
            <p className="enter mt-4 text-balance text-lg font-medium sm:mt-6 sm:text-2xl" style={{ animationDelay: "240ms" }}>
              {identite.titre}
            </p>
            <p
              className="enter mt-2 min-h-[2lh] text-lg text-muted sm:min-h-0 sm:text-xl"
              style={{ animationDelay: "320ms" }}
            >
              Je construis <Typewriter mots={expressions} />
            </p>
            <p className="enter mt-5 max-w-2xl leading-relaxed text-muted sm:mt-6" style={{ animationDelay: "420ms" }}>
              <span className="sm:hidden">{identite.accrocheCourte}</span>
              <span className="hidden sm:inline">{identite.accroche}</span>
            </p>
            <div className="enter mt-6 flex flex-wrap gap-3 sm:mt-8" style={{ animationDelay: "520ms" }}>
              <a
                href="#projets"
                className="group rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
              >
                Voir mes projets{" "}
                <span className="inline-block transition-transform group-hover:translate-y-0.5">↓</span>
              </a>
              <a
                href="#contact"
                className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-ink"
              >
                Me contacter
              </a>
            </div>

            <dl className="mt-10 grid max-w-3xl grid-cols-3 gap-2 sm:mt-16 sm:gap-4">
              {[
                { v: "2023 – 2026", vc: "2023–26", l: "En production sur le portail national du Bénin", lc: "Portail national du Bénin" },
                { v: "Master IA", vc: "Master IA", l: "Big Data & Intelligence Artificielle, 2026", lc: "Big Data & IA, 2026" },
                { v: "Full-stack", vc: "Full-stack", l: "Python côté serveur, Next.js côté interface", lc: "Python et Next.js" },
              ].map((c, i) => (
                <div
                  key={c.v}
                  className="enter card-glow rounded-xl border border-line bg-surface/80 p-3 backdrop-blur sm:rounded-2xl sm:p-5"
                  style={{ animationDelay: `${640 + i * 110}ms` }}
                >
                  <dt className="sr-only">{c.l}</dt>
                  <dd className="whitespace-nowrap font-serif text-[clamp(1rem,5.2vw,1.25rem)] leading-tight sm:text-3xl">
                    <span className="sm:hidden">{c.vc}</span>
                    <span className="hidden sm:inline">{c.v}</span>
                  </dd>
                  <dd className="mt-1 text-xs leading-snug text-muted sm:text-sm">
                    <span className="sm:hidden">{c.lc}</span>
                    <span className="hidden sm:inline">{c.l}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Bandeau de technologies */}
        <div className="marquee overflow-hidden border-y border-line bg-surface py-3" aria-hidden>
          <div className="marquee-track gap-8 pr-8">
            {[...toutesCompetences, ...toutesCompetences].map((c, i) => (
              <span
                key={i}
                className="flex items-center gap-8 whitespace-nowrap text-sm tracking-wide text-muted"
              >
                {c}
                <span className="h-1 w-1 rounded-full bg-accent/60" />
              </span>
            ))}
          </div>
        </div>

        <Explorer />

        {/* Parcours */}
        <section id="parcours" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-24">
          <Reveal>
            <TitreSection kicker="Expérience" titre="Parcours" />
          </Reveal>
          <ol className="relative mt-8 space-y-6 pl-8 sm:mt-12 sm:space-y-8 sm:pl-10">
            <span
              className="absolute bottom-2 left-[5px] top-2 w-px bg-linear-to-b from-accent via-pro to-transparent"
              aria-hidden
            />
            {experiences.map((e, i) => (
              <Reveal as="li" key={e.poste + e.periode} delay={i * 120} className="relative">
                <span
                  className={`absolute -left-8 top-6 h-[11px] w-[11px] rounded-full border-2 border-accent sm:-left-10 ${
                    i === 0 ? "pulse bg-pro" : "bg-bg"
                  }`}
                  aria-hidden
                />
                <div className="card-glow rounded-2xl border border-line bg-surface p-6">
                  <p className="text-sm font-medium text-accent">{e.periode}</p>
                  <h3 className="mt-1 text-lg font-medium">
                    {e.poste} · {e.entreprise}
                  </h3>
                  {e.contexte && <p className="text-sm text-muted">{e.contexte}</p>}
                  {e.points.length > 0 && <Puces points={e.points} />}
                  {e.missions?.map((m) => (
                    <div key={m.titre} className="mt-4 border-l-2 border-accent-soft pl-4">
                      <p className="text-sm font-medium">
                        Mission : {m.titre}
                        <span className="ml-2 font-normal text-muted">· {m.periode}</span>
                      </p>
                      <Puces points={m.points} />
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </ol>

          <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6">
            <Reveal className="card-glow rounded-2xl border border-line bg-surface p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Formation</h3>
              <ul className="mt-4 space-y-4">
                {formations.map((f) => (
                  <li key={f.diplome}>
                    <p className="font-medium">{f.diplome}</p>
                    <p className="text-sm text-muted">
                      {f.ecole} · {f.annee}
                    </p>
                    {f.detail && <p className="mt-1 text-sm leading-relaxed">{f.detail}</p>}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120} className="card-glow rounded-2xl border border-line bg-surface p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Langues</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {langues.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Freelance */}
        <section id="freelance" className="relative overflow-hidden border-y border-line bg-surface">
          <div className="blob -z-0 bottom-[-30%] right-[-10%] h-96 w-96 bg-accent opacity-20" aria-hidden />
          <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-24">
            <Reveal>
              <TitreSection kicker="Indépendants, associations, PME" titre="Ce que je peux faire pour vous" />
            </Reveal>
            <ul className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6">
              {offreFreelance.map((o, i) => (
                <Reveal
                  as="li"
                  key={o.titre}
                  delay={i * 100}
                  className="card-glow group rounded-2xl border border-line bg-bg/60 p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-2xl text-accent transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                      {iconesOffre[i]}
                    </span>
                    <span className="font-serif text-4xl text-line">0{i + 1}</span>
                  </div>
                  <p className="mt-4 text-lg font-medium">{o.titre}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{o.description}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-24">
          <Reveal className="relative overflow-hidden rounded-3xl bg-ink p-8 text-bg sm:p-14">
            <div className="blob right-[-10%] top-[-30%] h-72 w-72 bg-accent opacity-40" aria-hidden />
            <div className="blob bottom-[-40%] left-[20%] h-64 w-64 bg-pro opacity-30" style={{ animationDelay: "-9s" }} aria-hidden />
            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-wider opacity-70">Échangeons</p>
              <h2 className="mt-2 font-serif text-4xl sm:text-6xl">Un poste, une mission, une idée ?</h2>
              <p className="mt-4 max-w-xl leading-relaxed opacity-75">
                Écrivez-moi, je réponds rapidement.
              </p>
              <a
                href={`mailto:${identite.email}`}
                className="mt-8 inline-block break-all font-serif text-2xl underline decoration-1 underline-offset-8 transition-opacity hover:opacity-80 sm:text-4xl"
              >
                {identite.email}
              </a>
              <p className="mt-8 text-sm opacity-70">
                {identite.ville} · {identite.mobilite}
              </p>
              <ul className="mt-6 flex flex-wrap gap-3 text-sm">
                <LienContact href={identite.github} externe>
                  GitHub ↗
                </LienContact>
                {identite.linkedin && (
                  <LienContact href={identite.linkedin} externe>
                    LinkedIn ↗
                  </LienContact>
                )}
                <LienContact href={identite.cv} telecharger>
                  Télécharger mon CV
                </LienContact>
                <LienContact href="/cv">CV en ligne</LienContact>
              </ul>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-4 py-8 text-sm text-muted sm:px-6">
          <span>
            © 2026 {identite.prenom} {identite.nom} ·{" "}
            <Link href="/mentions-legales" className="hover:text-ink">
              Mentions légales
            </Link>
          </span>
          <a href="#" className="hover:text-ink">
            Retour en haut ↑
          </a>
        </div>
      </footer>
    </>
  );
}

function Puces({ points }: { points: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted">
      {points.map((p) => (
        <li key={p} className="flex gap-2">
          <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
          {p}
        </li>
      ))}
    </ul>
  );
}

function LienContact({
  href,
  externe,
  telecharger,
  children,
}: {
  href: string;
  externe?: boolean;
  telecharger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        {...(externe ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(telecharger ? { download: true } : {})}
        className="inline-block rounded-full border border-bg/25 px-4 py-2 transition-all hover:-translate-y-0.5 hover:bg-bg hover:text-ink"
      >
        {children}
      </a>
    </li>
  );
}
