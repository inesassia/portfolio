import type { Metadata } from "next";
import Link from "next/link";
import { identite } from "@/data/profil";

export const metadata: Metadata = {
  title: `Mentions légales · ${identite.prenom} ${identite.nom}`,
  description: "Éditrice, hébergeur et données personnelles du portfolio.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegales() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <Link href="/" className="text-sm text-muted hover:text-ink">
        ← Retour au portfolio
      </Link>

      <h1 className="mt-8 font-serif text-4xl sm:text-5xl">Mentions légales</h1>

      <section className="mt-10">
        <h2 className="text-lg font-semibold">Éditrice du site</h2>
        <p className="mt-2 leading-relaxed text-muted">
          {identite.prenom} {identite.nom}, développeuse, {identite.ville}.
          <br />
          Contact :{" "}
          <a href={`mailto:${identite.email}`} className="text-ink underline underline-offset-4">
            {identite.email}
          </a>
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Hébergeur</h2>
        <p className="mt-2 leading-relaxed text-muted">
          Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.
          <br />
          <a href="https://vercel.com" className="text-ink underline underline-offset-4">
            vercel.com
          </a>
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Données personnelles et cookies</h2>
        <p className="mt-2 leading-relaxed text-muted">
          Ce site ne dépose aucun cookie, n&apos;utilise aucun outil de mesure d&apos;audience et ne
          collecte aucune donnée personnelle. Si vous m&apos;écrivez par email, votre message sert
          uniquement à vous répondre.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Propriété intellectuelle</h2>
        <p className="mt-2 leading-relaxed text-muted">
          Les textes et visuels de ce site sont la propriété de {identite.prenom} {identite.nom},
          sauf mention contraire.
        </p>
      </section>
    </main>
  );
}
