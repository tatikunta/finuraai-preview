import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { demoConfig, type DemoChapter } from '../../lib/demo';

type Props = {
  autoFocusPlay?: boolean;
  compact?: boolean;
};

type VttCue = { t: number; text: string };

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function parseVtt(raw: string): VttCue[] {
  const cues: VttCue[] = [];
  const blocks = raw
    .replace(/^\uFEFF/, '')
    .trim()
    .split(/\n\n+/);

  for (const block of blocks) {
    const lines = block.split(/\n/).filter((l) => l.trim().length > 0);
    if (!lines.length || lines[0].startsWith('WEBVTT')) continue;

    let timingLine = lines[0];
    let textLines = lines.slice(1);
    if (!timingLine.includes('-->') && lines[1]?.includes('-->')) {
      timingLine = lines[1];
      textLines = lines.slice(2);
    }
    if (!timingLine.includes('-->')) continue;

    const start = timingLine.split('-->')[0]?.trim();
    if (!start) continue;
    const parts = start.split(':');
    if (parts.length < 3) continue;
    const [h, m, rest] = parts;
    const [sec, ms = '0'] = rest.split('.');
    const t =
      Number(h) * 3600 + Number(m) * 60 + Number(sec) + Number(ms.padEnd(3, '0').slice(0, 3)) / 1000;
    const text = textLines.join(' ').replace(/\s+/g, ' ').trim();
    if (text) cues.push({ t, text });
  }
  return cues;
}

function transcriptFromVtt(cues: VttCue[], chapters: DemoChapter[]): string {
  if (!cues.length) return '';
  const sections: string[] = [];
  for (let i = 0; i < chapters.length; i++) {
    const start = chapters[i].t;
    const end = chapters[i + 1]?.t ?? Number.POSITIVE_INFINITY;
    const parts = cues.filter((c) => c.t >= start && c.t < end).map((c) => c.text);
    if (!parts.length) continue;
    sections.push(`## ${chapters[i].title}\n\n${parts.join(' ')}`);
  }
  if (!sections.length) {
    return cues.map((c) => c.text).join(' ');
  }
  return sections.join('\n\n');
}

export default function DemoPlayer({ autoFocusPlay = false, compact = false }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(demoConfig.durationSeconds);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [showTranscript, setShowTranscript] = useState(!compact);
  const [mediaError, setMediaError] = useState(false);
  const [chapters, setChapters] = useState<DemoChapter[]>(demoConfig.chapters);
  const [transcript, setTranscript] = useState<string>('');
  const captionsId = useId();

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const chaptersRes = await fetch(demoConfig.files.chapters);
        const chapterData = chaptersRes.ok ? await chaptersRes.json() : null;
        const nextChapters = Array.isArray(chapterData) ? (chapterData as DemoChapter[]) : demoConfig.chapters;
        if (!cancelled) setChapters(nextChapters);

        const [vttRes, transcriptRes] = await Promise.all([
          fetch(demoConfig.files.vtt),
          fetch(demoConfig.files.transcript),
        ]);
        const vttText = vttRes.ok ? await vttRes.text() : '';
        const mdText = transcriptRes.ok ? await transcriptRes.text() : '';
        const fromVtt = transcriptFromVtt(parseVtt(vttText), nextChapters);
        if (!cancelled) setTranscript((mdText && mdText.trim()) || fromVtt);
      } catch {
        // Keep embedded chapter fallbacks; transcript stays empty until retry.
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const track = video.textTracks[0];
    if (track) track.mode = captionsOn ? 'showing' : 'hidden';
  }, [captionsOn, mediaError, playing]);

  useEffect(() => {
    if (!autoFocusPlay) return;
    const btn = document.querySelector<HTMLButtonElement>('[data-demo-play]');
    btn?.focus();
  }, [autoFocusPlay]);

  const activeChapter = useMemo(() => {
    let active = chapters[0];
    for (const chapter of chapters) {
      if (current >= chapter.t) active = chapter;
    }
    return active;
  }, [chapters, current]);

  function togglePlay() {
    const video = videoRef.current;
    if (!video || mediaError || !demoConfig.ready) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  }

  function seek(time: number) {
    const video = videoRef.current;
    if (!video || mediaError || !demoConfig.ready) return;
    video.currentTime = time;
    setCurrent(time);
  }

  function onFullscreen() {
    const video = videoRef.current;
    if (!video) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void video.requestFullscreen?.();
    }
  }

  const showPlaceholder = !demoConfig.ready || mediaError;

  return (
    <div className="border border-ink/15 bg-paper">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-rule px-4 py-3 md:px-5">
        <div>
          <p className="eyebrow">Demo video</p>
          <h2 className="font-display text-2xl md:text-3xl text-ink mt-1 tracking-display">
            {demoConfig.title}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            {demoConfig.durationLabel} · illustrative data, real policies
          </p>
        </div>
      </div>

      <div className="relative bg-dark-paper text-dark-ink">
        {showPlaceholder ? (
          <div className="relative aspect-video w-full overflow-hidden">
            <img
              src={demoConfig.files.poster}
              alt="Poster frame for the FINURA governance demo video"
              className="h-full w-full object-cover"
              width={1920}
              height={1080}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-dark-paper/55 px-6 text-center">
              <p className="font-display text-2xl md:text-4xl tracking-display">
                {demoConfig.ready ? 'Video unavailable' : 'Demo video coming shortly'}
              </p>
              <p className="max-w-md text-sm text-dark-ink-muted">
                {demoConfig.ready
                  ? 'The demo file could not be loaded. Try Download the video below, or refresh.'
                  : `A ${demoConfig.durationLabel} walkthrough of Record, Prove and Stop.`}
              </p>
            </div>
          </div>
        ) : (
          <video
            ref={videoRef}
            className="aspect-video w-full bg-black"
            poster={demoConfig.files.poster}
            preload="metadata"
            playsInline
            crossOrigin="anonymous"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => {
              setDuration(e.currentTarget.duration || duration);
              setMediaError(false);
            }}
            onError={(e) => {
              // Only treat a real media error as fatal. Browsers can emit
              // source-selection noise when multiple <source> tags are present.
              if (e.currentTarget.error) setMediaError(true);
            }}
          >
            {/* Single source: web cut is used for all viewports (720 slot is the same file). */}
            <source src={demoConfig.files.mp4} type="video/mp4" />
            <track
              id={captionsId}
              kind="captions"
              srcLang="en"
              label="English"
              src={demoConfig.files.vtt}
              default
            />
          </video>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-rule px-3 py-3 md:px-4">
        <button
          type="button"
          className="btn btn-primary"
          data-demo-play
          onClick={togglePlay}
          disabled={showPlaceholder}
          aria-disabled={showPlaceholder}
        >
          {playing ? 'Pause' : 'Play'}
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setCaptionsOn((v) => !v)}
          aria-pressed={captionsOn}
        >
          Captions {captionsOn ? 'on' : 'off'}
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onFullscreen}
          disabled={showPlaceholder}
        >
          Fullscreen
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => setShowTranscript((v) => !v)}
          aria-expanded={showTranscript}
        >
          Transcript
        </button>
        <p className="mono ml-auto text-xs text-ink-muted">
          {formatTime(current)} / {formatTime(duration)}
          {activeChapter ? ` · ${activeChapter.title}` : ''}
        </p>
      </div>

      <div className="px-3 py-3 md:px-4">
        <label className="sr-only" htmlFor="demo-scrubber">
          Seek
        </label>
        <input
          id="demo-scrubber"
          type="range"
          min={0}
          max={duration}
          step={0.1}
          value={current}
          onChange={(e) => seek(Number(e.target.value))}
          disabled={showPlaceholder}
          className="w-full accent-[var(--color-accent)]"
        />
        <div className="relative mt-2 hidden h-2 md:block" aria-hidden="true">
          {chapters.map((chapter) => (
            <button
              key={chapter.t}
              type="button"
              title={chapter.title}
              className="absolute top-0 h-2 w-0.5 -translate-x-1/2 bg-accent"
              style={{ left: `${(chapter.t / Math.max(duration, 1)) * 100}%` }}
              onClick={() => seek(chapter.t)}
            />
          ))}
        </div>
      </div>

      <div className="border-t border-rule px-4 py-4 md:px-5">
        <p className="eyebrow mb-3">Chapters</p>
        <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((chapter, index) => (
            <li key={chapter.t}>
              <button
                type="button"
                className={[
                  'w-full border px-3 py-2 text-left text-sm transition-colors',
                  activeChapter?.t === chapter.t
                    ? 'border-ink bg-paper-2'
                    : 'border-rule hover:border-ink/40',
                ].join(' ')}
                onClick={() => seek(chapter.t)}
                disabled={showPlaceholder}
              >
                <span className="mono text-[0.7rem] text-ink-muted">
                  {index + 1}. {formatTime(chapter.t)}
                </span>
                <span className="mt-1 block text-ink-soft">{chapter.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {demoConfig.ready && (
        <div className="border-t border-rule px-4 py-4 md:px-5 text-sm text-ink-muted">
          <a className="text-accent underline" href={demoConfig.files.mp4} download>
            Download the video
          </a>
          {demoConfig.youtubeBackup ? (
            <>
              {' '}
              ·{' '}
              <a
                className="text-accent underline"
                href={demoConfig.youtubeBackup}
                rel="noreferrer"
                target="_blank"
              >
                Unlisted YouTube backup
              </a>
            </>
          ) : null}
        </div>
      )}

      {showTranscript && (
        <div className="border-t border-rule px-4 py-5 md:px-5">
          <h3 className="font-display text-xl text-ink mb-3 tracking-display">Transcript</h3>
          <div className="prose-finura max-h-72 overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed">
            {transcript || 'Transcript loading…'}
          </div>
        </div>
      )}
    </div>
  );
}
