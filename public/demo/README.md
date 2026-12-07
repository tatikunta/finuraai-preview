# Demo media

Wired filenames (do not rename without updating `src/lib/demo.ts`):

| File | Purpose |
|---|---|
| `finura-governance-demo.mp4` | Default web-optimized source (also copied to the `-720` slot) |
| `finura-governance-demo-720.mp4` | Narrow-viewport source (same cut; no separate 1080p master) |
| `finura-governance-demo.vtt` | English captions (WebVTT), default on |
| `finura-governance-demo.srt` | Optional SubRip twin of the VTT |
| `finura-governance-demo-poster.png` | Poster still |
| `transcript.md` | Transcript panel (generated from VTT cues + chapter headings) |
| `chapters.json` | Chapter markers `{ "t": seconds, "title": "..." }` |

Set `ready: true` in `src/lib/demo.ts` when these files are present.
