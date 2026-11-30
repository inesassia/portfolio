# Portfolio · Ines Assia HOUNKPONOU

Portfolio de développeuse (Next.js 16, React 19, Tailwind CSS 4, TypeScript), entièrement statique.

## Modifier le contenu

Tout le texte est dans **`src/data/profil.ts`** : identité, expériences, formations, projets, compétences, offre freelance.
## CV

Le CV est généré à partir des mêmes données : page `/cv` (version en ligne) et `public/CV_Ines_HOUNKPONOU.pdf` (téléchargement).
Après avoir modifié `profil.ts`, régénérer le PDF (Google Chrome requis) :

```bash
npm run dev            # dans un premier terminal
npm run cv:pdf         # dans un second : imprime http://localhost:3000/cv en PDF
```

Vérifier que le PDF tient sur une page ; sinon, raccourcir le texte ou resserrer `src/app/cv/cv.css`.

## Lancer en local

```bash
source ~/.nvm/nvm.sh && nvm use 22
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Déployer sur Vercel

1. Créer un dépôt GitHub et y pousser ce dossier.
2. Sur vercel.com : « Add New Project », importer le dépôt, laisser les réglages par défaut.
3. Chaque push sur `main` redéploie automatiquement.
