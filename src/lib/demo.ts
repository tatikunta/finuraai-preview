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
    mp4Mobile: string;
    vtt: string;
    poster: string;
    transcript: string;
    chapters: string;
  };
  youtubeBackup: string | null;
  chapters: DemoChapter[];
};

/**
 * Single config for demo media. Drop final assets into `public/demo/` and
 * flip `ready` to true. Chapter times live in `public/demo/chapters.json`
 * (kept in sync here for the player).
 */
export const demoConfig: DemoConfig = {
  ready: false,
  title: 'How FINURA governs an AI agent',
  durationLabel: '2:45',
  durationSeconds: 165,
  files: {
    mp4: withBase('/demo/finura-governance-demo.mp4'),
    mp4Mobile: withBase('/demo/finura-governance-demo-720.mp4'),
    vtt: withBase('/demo/finura-governance-demo.vtt'),
    poster: withBase('/demo/finura-governance-demo-poster.jpg'),
    transcript: withBase('/demo/transcript.md'),
    chapters: withBase('/demo/chapters.json'),
  },
  youtubeBackup: null,
  chapters: [
    { t: 10, title: 'The agent proposes' },
    { t: 24, title: 'Every step recorded' },
    { t: 52, title: 'The reason, shown' },
    { t: 74, title: 'A suspicious action, stopped' },
    { t: 110, title: 'A person decides' },
    { t: 132, title: 'Replay and verify' },
  ],
};
