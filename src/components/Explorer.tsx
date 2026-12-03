"use client";

import { useMemo, useState } from "react";
import Reveal from "./Reveal";
import TitreSection from "./TitreSection";
import { autresProjets, competences, projets, type Projet } from "@/data/profil";

const techsProjets = Array.from(new Set(projets.flatMap((p) => p.stack)));

/** Couverture visuelle de chaque projet : dégradé + motif + symbole. */
const couvertures: Record<string, { degrade: string; symbole: string }> = {
  "recherche-semantique": { degrade: "from-[#0f766e] to-[#1f4e79]", symbole: "⌕" },
  fonbench: { degrade: "from-[#b45309] to-[#0f766e]", symbole: "∿" },
  "eeg-epilepsie": { degrade: "from-[#be123c] to-[#4338ca]", symbole: "⌇" },
  mathspro: { degrade: "from-[#1B4FD8] to-[#FF6B35]", symbole: "∑" },
  expansion: { degrade: "from-[#7c3aed] to-[#db2777]", symbole: "✦" },
  alliance: { degrade: "from-[#be123c] to-[#f59e0b]", symbole: "♡" },
};

export default function Explorer() {
  const [filtre, setFiltre] = useState<string | null>(null);

  const visibles = useMemo(
    () => (filtre ? projets.filter((p) => p.stack.includes(filtre)) : projets),
    [filtre],
  );

  function choisir(tech: string, defiler = false) {
    setFiltre((f) => (f === tech ? null : tech));
    if (defiler) document.getElementById("projets")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <section id="projets" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-24">
        <Reveal>
          <TitreSection kicker="Réalisations" titre="Projets" />
          <p className="mt-3 max-w-2xl text-muted">
            Un projet en entreprise, deux travaux de recherche et des projets menés de bout en bout. Filtrez par technologie
            pour voir où je l&apos;ai utilisée.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div
            className="defile-x -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
            role="group"
            aria-label="Filtrer par technologie"
          >
            <Puce actif={filtre === null} onClick={() => setFiltre(null)}>
              Tous
            </Puce>
            {techsProjets.map((t) => (
              <Puce key={t} actif={filtre === t} onClick={() => choisir(t)}>
                {t}
              </Puce>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:mt-10 md:grid-cols-2">
          {visibles.map((p, i) => (
            <div
              key={`${filtre ?? "tous"}-${p.slug}`}
              className="enter"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <CarteProjet projet={p} filtre={filtre} />
            </div>
          ))}
        </div>

        <Reveal>
          <h3 className="mt-12 text-sm font-semibold uppercase tracking-wider text-muted sm:mt-16">
            Autres projets
          </h3>
        </Reveal>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {autresProjets.map((p, i) => (
            <Reveal
              as="li"
              key={p.titre}
              delay={i * 100}
              className="card-glow rounded-xl border border-line bg-surface p-5"
            >
              <p className="font-medium">{p.titre}</p>
              <p className="mt-1 text-sm text-muted">{p.description}</p>
              <p className="mt-3 text-xs text-muted">{p.stack.join(" · ")}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section id="competences" className="border-y border-line bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-24">
          <Reveal>
            <TitreSection kicker="Savoir-faire" titre="Compétences" />
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-pro" /> Utilisé en production, en entreprise
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full border-2 border-accent" /> Utilisé dans mes projets
              </span>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {competences.map((g, i) => (
              <Reveal
                key={g.titre}
                delay={i * 90}
                className="card-glow rounded-2xl border border-line bg-bg/50 p-5"
              >
                <h3 className="font-medium">{g.titre}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.pro.map((c) => (
                    <li key={c}>
                      <Competence nom={c} type="pro" onChoisir={choisir} />
                    </li>
                  ))}
                  {g.projets.map((c) => (
                    <li key={c}>
                      <Competence nom={c} type="projets" onChoisir={choisir} />
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">
            Cliquez sur une compétence soulignée pour voir les projets où je l&apos;ai mise en œuvre.
          </p>
        </div>
      </section>
    </>
  );
}

function Competence({
  nom,
  type,
  onChoisir,
}: {
  nom: string;
  type: "pro" | "projets";
  onChoisir: (t: string, defiler: boolean) => void;
}) {
  const style =
    type === "pro"
      ? "bg-pro-soft text-pro border-transparent"
      : "bg-transparent text-accent border-accent/40";
  const classes = `inline-block rounded-full border px-3 py-1 text-sm transition-transform ${style}`;
  if (!techsProjets.includes(nom)) return <span className={classes}>{nom}</span>;
  return (
    <button
      type="button"
      onClick={() => onChoisir(nom, true)}
      className={`${classes} cursor-pointer underline decoration-dotted underline-offset-4 hover:-translate-y-0.5`}
    >
      {nom}
    </button>
  );
}

function CarteProjet({ projet: p, filtre }: { projet: Projet; filtre: string | null }) {
  const [ouvert, setOuvert] = useState(false);
  const couv = couvertures[p.slug] ?? { degrade: "from-accent to-pro", symbole: "◆" };

  return (
    <article className="card-glow group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div className={`relative h-36 overflow-hidden bg-linear-to-br ${couv.degrade}`}>
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
          aria-hidden
        />
        <span
          className="absolute -bottom-6 right-4 font-serif text-[9rem] leading-none text-white/25 transition-transform duration-700 group-hover:-translate-y-2 group-hover:rotate-6"
          aria-hidden
        >
          {couv.symbole}
        </span>
        <div className="absolute left-5 top-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-medium text-[#16181d]">
            {{ pro: "En entreprise", recherche: "Recherche", perso: "Projet" }[p.cadre]}
          </span>
          <span className="rounded-full bg-black/25 px-2.5 py-0.5 text-white backdrop-blur">
            {p.statut}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-3xl leading-tight">{p.titre}</h3>
        <p className="mt-1 text-sm text-muted">{p.sousTitre}</p>

        <p className="mt-4 text-sm leading-relaxed text-muted">{p.contexte}</p>

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
            ouvert ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden" inert={!ouvert}>
            <dl className="space-y-4 pt-4 text-sm leading-relaxed">
              <div>
                <dt className="font-medium">Ce que j&apos;ai réalisé</dt>
                <dd className="mt-1">
                  <ul className="space-y-1.5 text-muted">
                    {p.realisation.map((r) => (
                      <li key={r} className="flex gap-2">
                        <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                        {r}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="font-medium">Résultat</dt>
                <dd className="mt-1 text-muted">{p.resultat}</dd>
              </div>
            </dl>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOuvert((o) => !o)}
          aria-expanded={ouvert}
          className="mt-4 flex cursor-pointer items-center gap-1.5 self-start text-sm font-medium text-accent"
        >
          {ouvert ? "Réduire" : "Lire l'étude de cas"}
          <span className={`inline-block transition-transform duration-300 ${ouvert ? "rotate-180" : ""}`}>
            ↓
          </span>
        </button>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((t) => (
            <li
              key={t}
              className={`rounded-md px-2 py-0.5 text-xs transition-colors ${
                t === filtre ? "bg-accent text-surface" : "bg-bg text-muted"
              }`}
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-4 pt-6 text-sm">
          {p.liens.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/lien inline-flex items-center gap-1 rounded-full bg-ink px-4 py-2 font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              {l.label}
              <span className="transition-transform group-hover/lien:-translate-y-0.5 group-hover/lien:translate-x-0.5">
                ↗
              </span>
            </a>
          ))}
          {p.note && <span className="text-xs text-muted">{p.note}</span>}
        </div>
      </div>
    </article>
  );
}

function Puce({
  actif,
  onClick,
  children,
}: {
  actif: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={actif}
      className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3 py-1 text-sm transition-all duration-300 ${
        actif
          ? "scale-105 border-accent bg-accent text-surface shadow-md"
          : "border-line bg-surface text-muted hover:-translate-y-0.5 hover:border-accent hover:text-accent"
      }`}
    >
      {children}
    </button>
  );
}
