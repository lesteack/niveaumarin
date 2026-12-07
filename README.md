# niveaumarin — Site de l’exposé « L’élévation du niveau marin »

Site statique one-page en défilement, conçu comme **support d’une présentation
orale** (gros textes, une idée par écran) avec un effet central : un **glacier
qui fond au scroll** pendant que l’eau monte.

## Contenu

- `index.html` — la page (structure fidèle aux 7 slides de l’exposé)
- `style.css` — styles, palette Ocean Gradient (cohérente avec le deck)
- `script.js` — animations au scroll : révélations, compteurs, scène glacier
- `assets/` — les 4 images extraites du PowerPoint (NOAA, expérience de
  dilatation, Sentinel-2 Groenland, banquise 1984–2012)

## Lancer en local

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Déployer sur GitHub Pages

Settings → Pages → Source : « Deploy from a branch » → `main` → `/ (root)`.
