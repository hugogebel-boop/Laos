# Voyage Laos — Expérience (Vite + React + TS)

Un site ultra‑sobre façon maison de luxe : hero canvas animé, collage éditorial, itinéraire vertical sticky.

## Démarrer en local

```bash
npm i
npm run dev
```
Puis ouvre http://localhost:5173

Les images sont dans `public/assets/`. Remplace si besoin (ex. `public/assets/1739048.jpg`).

## Déployer sur GitHub Pages (automatique)

1. Crée un repo GitHub (ex. `laos-experience`) et pousse ce dossier :
   ```bash
   git init
   git add .
   git commit -m "initial"
   git branch -M main
   git remote add origin git@github.com:<TON_USER>/<TON_REPO>.git
   git push -u origin main
   ```
2. Va dans **Settings → Pages** et sélectionne **GitHub Actions** comme source.
3. Pousse sur `main` : l’action CI construit le site et le publie.
   - La base URL est automatiquement `/<repo>/` via l’ENV `VITE_BASE`.

URL finale : `https://<TON_USER>.github.io/<TON_REPO>/`

## Ajuster le nom du repo localement (optionnel)

Si tu veux tester la base en local build :
```bash
VITE_BASE="/<TON_REPO>/" npm run build
npm run preview
```

## Structure

- `src/App.tsx` : page principale (canvas, collage, itinéraire sticky)
- `src/main.tsx` : entrée React
- `public/assets/*` : images
- `vite.config.ts` : config Vite (base dynamique via `VITE_BASE`)
- `.github/workflows/deploy.yml` : déploiement GitHub Pages

---

### Tips
- Pour remplacer la photo du **hero**, mets ton image dans `public/assets/` et édite `sources` dans `App.tsx`.
- Les pastilles de l’itinéraire sont **cliquables** (autoscroll). Le contenu à droite change en douceur lorsqu’on scrolle.