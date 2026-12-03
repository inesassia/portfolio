import type { Metadata } from "next";
import Link from "next/link";
import { cv, experiences, formations, identite, langues, projets } from "@/data/profil";
import "./cv.css";

export const metadata: Metadata = {
  title: `CV · ${identite.prenom} ${identite.nom}`,
  description: `CV de ${identite.prenom} ${identite.nom}, ${identite.titre}.`,
};

const sansProtocole = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");

export default function PageCV() {
  const projetsCv = cv.projets
    .map((slug) => projets.find((p) => p.slug === slug))
    .filter((p) => p !== undefined);

  const liens = [identite.site, identite.linkedin, identite.github].filter(
    (l): l is string => Boolean(l),
  );

  return (
    <div className="cv-ecran">
      <nav className="cv-barre" aria-label="Actions du CV">
        <Link href="/">← Retour au portfolio</Link>
        <a href={identite.cv} download className="cv-bouton">
          Télécharger le PDF
        </a>
      </nav>

      <article className="cv-feuille">
        <header>
          <h1>
            {identite.prenom} {identite.nom}
          </h1>
          <p className="cv-titre">{identite.titre}</p>
          <p className="cv-coord">
            {identite.ville}, ouverte aux postes à Valenciennes, Lille et alentours
          </p>
          <p className="cv-coord">
            <a href={`mailto:${identite.email}`}>{identite.email}</a>
            {liens.map((l) => (
              <span key={l}>
                {" · "}
                <a href={l}>{sansProtocole(l)}</a>
              </span>
            ))}
          </p>
        </header>

        <section>
          <h2>Profil</h2>
          {cv.profil.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section>
          <h2>Compétences</h2>
          <ul>
            {cv.competences.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Expériences professionnelles</h2>
          {experiences.map((e) => (
            <div key={e.poste + e.periode} className="cv-bloc">
              <p className="cv-ligne">
                <span>
                  <strong>{e.poste}</strong>, {e.entreprise}
                  {(e.contexteCv ?? e.contexte) ? ` (${e.contexteCv ?? e.contexte})` : ""}
                </span>
                <em>{e.periode}</em>
              </p>
              {e.points.length > 0 && (
                <ul>
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
              {e.missions?.map((m) => (
                <div key={m.titre} className="cv-mission">
                  <p className="cv-ligne">
                    <span>Mission : {m.titre}</span>
                    <em>{m.periode}</em>
                  </p>
                  <ul>
                    {m.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </section>

        <section>
          <h2>Projets</h2>
          {projetsCv.map((p) => {
            const lien = p.liens[0]?.href;
            return (
              <div key={p.slug} className="cv-bloc">
                <p className="cv-ligne">
                  <span>
                    <strong>{p.titre}</strong>, {p.sousTitre.charAt(0).toLowerCase() + p.sousTitre.slice(1)}
                  </span>
                  {lien && (
                    <a href={lien} className="cv-lien">
                      {sansProtocole(lien)}
                    </a>
                  )}
                </p>
                <p>{p.resumeCv}</p>
                <p className="cv-stack">{p.stack.join(" · ")}</p>
              </div>
            );
          })}
        </section>

        <section>
          <h2>Formation</h2>
          {formations.map((f) => (
            <div key={f.diplome}>
              <p className="cv-ligne">
                <span>
                  <strong>{f.diplome}</strong>, {f.ecole}
                </span>
                <em>{f.annee}</em>
              </p>
              {f.detail && <p className="cv-stack">{f.detail}</p>}
            </div>
          ))}
        </section>

        <section>
          <h2>Stack technique</h2>
          <p>
            <strong>En entreprise :</strong> {cv.stackPro}
          </p>
          <p>
            <strong>En projets :</strong> {cv.stackProjets}
          </p>
        </section>

        <section>
          <h2>Langues</h2>
          <p>{langues.join(" · ")}</p>
        </section>
      </article>
    </div>
  );
}
