# Demo media (v2 global cut)

Wired filenames (do not rename without updating `src/lib/demo.ts`):

| File | Purpose |
|---|---|
| `finura-governance-demo.mp4` | Default web-optimized source (also copied to the `-720` slot) |
| `finura-governance-demo-720.mp4` | Same cut (single-source player uses the primary mp4) |
| `finura-governance-demo.vtt` | English captions (WebVTT), default on |
| `finura-governance-demo.srt` | Optional SubRip twin of the VTT |
| `finura-governance-demo-poster.png` | Poster still |
| `transcript.md` | Transcript panel (generated from VTT cues + chapter headings) |
| `chapters.json` | Chapter markers `{ "t": seconds, "title": "..." }` |

Asset URLs are cache-busted via `?v=` in `src/lib/demo.ts`. Set `ready: true` when these files are present.
