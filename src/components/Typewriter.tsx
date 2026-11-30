"use client";

import { useEffect, useState } from "react";

/** Écrit puis efface tour à tour chaque expression. */
export default function Typewriter({ mots }: { mots: string[] }) {
  const [index, setIndex] = useState(0);
  const [texte, setTexte] = useState("");
  const [efface, setEfface] = useState(false);

  useEffect(() => {
    const mot = mots[index % mots.length];
    let delai = efface ? 35 : 65;
    if (!efface && texte === mot) delai = 1800;
    if (efface && texte === "") delai = 300;

    const t = setTimeout(() => {
      if (!efface && texte === mot) setEfface(true);
      else if (efface && texte === "") {
        setEfface(false);
        setIndex((i) => i + 1);
      } else setTexte(mot.slice(0, texte.length + (efface ? -1 : 1)));
    }, delai);
    return () => clearTimeout(t);
  }, [texte, efface, index, mots]);

  return (
    <span aria-live="off">
      <span className="text-gradient">{texte}</span>
      <span className="caret ml-0.5 inline-block h-[1em] w-[3px] translate-y-[0.15em] bg-accent" aria-hidden />
    </span>
  );
}
