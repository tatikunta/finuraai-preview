import { withBase } from './paths';

export type DemoChapter = {
  t: number;
  title: string;
};

export type DemoConfig = {
  /** Set true only when real media files are present in /public/demo */
  ready: boolean;
  title: string;
  durationLabel: string;
  durationSeconds: number;
  files: {
    mp4: string;
    /** Same web-optimized cut used for narrow viewports (no separate 1080p master). */
    mp4Mobile: string;
    vtt: string;
    poster: string;
    transcript: string;
    chapters: string;
  };
  youtubeBackup: string | null;
  chapters: DemoChapter[];
};

/** Cache-bust so browsers do not keep serving the previous demo cut. */
const DEMO_ASSET_VERSION = '2';

function demoAsset(path: string) {
  return `${withBase(path)}?v=${DEMO_ASSET_VERSION}`;
}

/**
 * Single config for demo media. Drop final assets into `public/demo/` and
 * flip `ready` to true. Chapter times live in `public/demo/chapters.json`
 * (kept in sync here for the player).
 */
export const demoConfig: DemoConfig = {
  ready: true,
  title: 'How FINURA governs an AI agent',
  durationLabel: '2:06',
  durationSeconds: 126,
  files: {
    mp4: demoAsset('/demo/finura-governance-demo.mp4'),
    mp4Mobile: demoAsset('/demo/finura-governance-demo-720.mp4'),
    vtt: demoAsset('/demo/finura-governance-demo.vtt'),
    poster: demoAsset('/demo/finura-governance-demo-poster.png'),
    transcript: demoAsset('/demo/transcript.md'),
    chapters: demoAsset('/demo/chapters.json'),
  },
  youtubeBackup: null,
  chapters: [
    { t: 0, title: 'AI agents propose. FINURA decides.' },
    { t: 15.1, title: 'Where FINURA sits' },
    { t: 27.0, title: 'Every step recorded' },
    { t: 38.8, title: 'The reason, shown' },
    { t: 48.0, title: 'A risky action, stopped' },
    { t: 67.7, title: 'A person decides' },
    { t: 75.7, title: 'Phase 1: banks & financial institutions' },
    { t: 93.0, title: 'Replay and verify' },
    { t: 99.9, title: 'Mapped to the rules that apply' },
    { t: 114.4, title: 'Record · Prove · Stop' },
  ],
};
