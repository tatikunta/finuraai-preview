# Demo media drop folder

Put the final demo assets in this directory. The site is wired to these exact filenames.

| File | Purpose |
|---|---|
| `finura-governance-demo.mp4` | Primary video (H.264 + AAC, 1920×1080, ≤ 25 MB) |
| `finura-governance-demo-720.mp4` | Mobile source |
| `finura-governance-demo.vtt` | English captions (WebVTT) |
| `finura-governance-demo-poster.jpg` | Poster / fallback still (1920×1080) |
| `transcript.md` | Full transcript panel |
| `chapters.json` | Chapter markers `{ "t": seconds, "title": "..." }` |

## Activate the real video

1. Replace the placeholder `poster.jpg`, `vtt`, `transcript.md`, and add both MP4 files.
2. Update chapter times in `chapters.json` if needed.
3. Open `src/lib/demo.ts` and set `ready: true`.
4. Optionally set `youtubeBackup` to an unlisted YouTube URL.

Until `ready` is true, the player shows the labelled “Demo video coming” poster, a six-frame storyboard fallback, captions/transcript placeholders, and never a blank box.

## Current placeholders

- Poster JPG/SVG: labelled coming-soon frame
- VTT + transcript: draft from the storyboard
- Chapters: storyboard times
- MP4 files: **not present** on purpose until delivery
