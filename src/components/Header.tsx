"use client";

import { useEffect, useState } from "react";

const nav = [
  { href: "#projets", label: "Projets" },
  { href: "#competences", label: "Compétences" },
  { href: "#parcours", label: "Parcours" },
  { href: "#freelance", label: "Freelance" },
  { href: "#contact", label: "Contact" },
];

export default function Header({ cv }: { cv: string }) {
  const [progression, setProgression] = useState(0);
  const [actif, setActif] = useState<string | null>(null);

  useEffect(() => {
    const surScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgression(max > 0 ? window.scrollY / max : 0);
      if (max > 0 && window.scrollY >= max - 4) setActif("#contact");
    };
    surScroll();
    window.addEventListener("scroll", surScroll, { passive: true });

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActif(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => {
      const el = document.querySelector(n.href);
      if (el) obs.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", surScroll);
      obs.disconnect();
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-20 border-b transition-colors duration-300 ${
        progression > 0.005 ? "border-line bg-bg/80 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#" className="group flex items-center gap-2 font-serif text-2xl">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-base text-surface transition-transform duration-300 group-hover:rotate-6">
            IH
          </span>
          <span className="hidden sm:inline">Ines Assia H.</span>
        </a>
        <nav aria-label="Navigation principale" className="flex items-center gap-5 text-sm">
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className={`relative rounded-full px-3 py-1.5 transition-colors ${
                    actif === n.href ? "bg-accent-soft text-accent" : "text-muted hover:text-ink"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={cv}
            download
            className="rounded-full bg-accent px-4 py-2 font-medium text-surface transition-transform hover:-translate-y-0.5"
          >
            CV (PDF)
          </a>
        </nav>
      </div>
      <div
        className="absolute bottom-0 left-0 h-[2px] origin-left bg-linear-to-r from-accent to-pro"
        style={{ transform: `scaleX(${progression})`, width: "100%" }}
        aria-hidden
      />
    </header>
  );
}
