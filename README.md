# FINURA AI — redesign preview

**This repository is a redesign preview only — not the live site.**

GitHub Pages serves the static Astro build at:

**https://tatikunta.github.io/finuraai-preview/**

Stack: Astro + React islands + Tailwind CSS v4. Project Pages `base` is `/finuraai-preview/`.

## Develop

```bash
npm ci
npm run dev
```

```bash
npm run build
npm run preview
```

Pushes to `main` build and deploy via `.github/workflows/pages.yml`. On a free GitHub plan the repo must be **public** for Pages to serve.
