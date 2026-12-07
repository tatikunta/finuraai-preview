# FINURA AI — redesign preview

**This repository is a redesign preview only — not the live site.**

GitHub Pages serves the static Astro build at:

**https://tatikunta.github.io/finuraai-preview/**

Stack: Astro + React islands + Tailwind CSS v4. Project Pages `base` is `/finuraai-preview/`. The preview is `noindex` / `Disallow: /`.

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

## Drop in the demo video

1. Add files under `public/demo/`:
   - `finura-governance-demo.mp4`
   - `finura-governance-demo-720.mp4`
   - `finura-governance-demo.vtt`
   - `finura-governance-demo-poster.jpg`
   - `transcript.md`
   - `chapters.json`
2. Set `ready: true` in `src/lib/demo.ts`.
3. Redeploy. Until then the player shows VC-facing “Demo video coming shortly” copy (no install instructions on the page).
