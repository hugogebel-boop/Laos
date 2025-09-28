# Voyage Laos — Expérience

**🔗 Site en ligne : https://hugogebel-boop.github.io/Laos/**

Site de présentation haut de gamme pour un voyage au Laos.  
Design épuré, animations fluides, timeline centrale “fixe” avec cartes alternées gauche/droite, et contenu entièrement piloté par vos **images locales**.

## ✨ Points forts
- **Hero** pleine largeur (zoom très doux + voile de lisibilité)
- **L’âme du Laos** : grille 4 visuels aux **formes variées** (panorama, portrait, carré, paysage)
- **Itinéraire** : barre verticale **fixe** au centre, **pastille dynamique** et cartes qui alternent à gauche/droite avec **parallaxe lissée** & focus progressif
- **Accessibilité** : respect de `prefers-reduced-motion`
- **Robuste aux assets** : pas d’échec de build si une image manque

## 🧱 Stack
- **Vite 5** + **React 18** + **TypeScript**
- Styles en **inline CSS** (zéro dépendance CSS)
- Import dynamique d’images via `import.meta.glob`

## 🚀 Démarrer
```bash
npm ci
npm run dev      # http://localhost:5173
npm run build
npm run preview
````

## 🗂️ Structure (simplifiée)

```
.
├─ src/
│  ├─ assets/            # placez vos images ici
│  │   hero.jpg
│  │   1.jpg ... 9.jpg
│  ├─ App.tsx
│  ├─ main.tsx
│  ├─ index.css
│  └─ vite-env.d.ts
├─ index.html
├─ vite.config.ts
└─ package.json
```

## 🖼️ Images & contenu

Le site charge automatiquement les images trouvées dans `src/assets/` :

* `hero.jpg` pour l’image principale du hero
* `1.jpg`…`9.jpg` pour les sections *L’âme du Laos*, *Itinéraire*, *Rejoindre*

> **Note** : utilisez des noms **en minuscules** (sensible à la casse sur GitHub Pages).

## 🧩 Textes

* Marque affichée (hero) dans `App.tsx` :

  ```ts
  const SITE_TITLE = "Atelier du Mékong";
  ```
* Contenu de l’itinéraire dans le tableau `stops` (toujours dans `App.tsx`).

## 🌐 Déploiement GitHub Pages

La configuration gère automatiquement la base `/<repo>/`.

* `vite.config.ts` :

  ```ts
  import { defineConfig } from 'vite'
  import react from '@vitejs/plugin-react'

  const repo = process.env.REPO_NAME ?? ''
  const isPages = process.env.GITHUB_PAGES === 'true'
  const isUserOrgPage = repo.endsWith('.github.io')

  export default defineConfig({
    plugins: [react()],
    base: isPages ? (isUserOrgPage || !repo ? '/' : `/${repo}/`) : '/',
  })
  ```
* Workflow `.github/workflows/pages.yml` : build → upload → deploy, plus 404 fallback.

## 🛠️ Dépannage rapide

* **Écran blanc en prod** : souvent la `base` → vérifier `vite.config.ts` et le workflow.
* **`import.meta.glob` introuvable** : vérifier `vite-env.d.ts` et `"types": ["vite/client"]` dans `tsconfig.json`.
* **`process` introuvable** dans `vite.config.ts` : `npm i -D @types/node` + `"types": ["vite/client","node"]`.

## 📄 Licence

Libre au choix (ex. MIT).

## 👤 Auteur

Projet privé de présentation — design et intégration sur mesure.

```