import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { demoConfig, type DemoChapter } from '../../lib/demo';

type Props = {
  autoFocusPlay?: boolean;
  compact?: boolean;
};

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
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
    fetch(demoConfig.files.chapters)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data)) setChapters(data);
      })
      .catch(() => undefined);

    fetch(demoConfig.files.transcript)
      .then((r) => (r.ok ? r.text() : ''))
      .then((text) => setTranscript(text))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const track = video.textTracks[0];
    if (track) track.mode = captionsOn ? 'showing' : 'hidden';
  }, [captionsOn, mediaError]);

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

  const storyboard = chapters.map((chapter, index) => ({
    ...chapter,
    caption: [
      'The agent proposes a refund.',
      'Every stage is written to the log.',
      'The reason and policy version are shown.',
      'A suspicious payout is stopped before the bank API.',
      'A high-risk action waits for a person.',
      'Replay the session and verify the hash chain.',
    ][index],
  }));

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
          <h2 className="font-display text-2xl md:text-3xl text-ink mt-1">
            {demoConfig.title}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            {demoConfig.durationLabel} · illustrative data, real policies
          </p>
        </div>
        {!demoConfig.ready && (
          <span className="label-box">Demo video coming — placeholder</span>
        )}
      </div>

      <div className="relative bg-dark-paper text-dark-ink">
        {showPlaceholder ? (
          <div className="relative aspect-video w-full overflow-hidden">
            <img
              src={demoConfig.files.poster}
              alt="Poster frame placeholder for the FINURA governance demo video"
              className="h-full w-full object-cover"
              width={1920}
              height={1080}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-dark-paper/55 px-6 text-center">
              <p className="font-display text-2xl md:text-4xl tracking-tight">
                Demo video coming
              </p>
              <p className="max-w-md text-sm text-dark-ink-muted">
                Drop the final MP4, WebVTT, poster and transcript into{' '}
                <span className="mono text-dark-accent">public/demo/</span>, then set{' '}
                <span className="mono text-dark-accent">ready: true</span> in{' '}
                <span className="mono text-dark-accent">src/lib/demo.ts</span>.
              </p>
            </div>
          </div>
        ) : (
          <video
            ref={videoRef}
            className="aspect-video w-full bg-black"
            poster={demoConfig.files.poster}
            preload="none"
            playsInline
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || duration)}
            onError={() => setMediaError(true)}
          >
            <source
              src={demoConfig.files.mp4Mobile}
              type="video/mp4"
              media="(max-width: 768px)"
            />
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
        <button type="button" className="btn btn-secondary" onClick={onFullscreen} disabled={showPlaceholder}>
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
              style={{ left: `${(chapter.t / duration) * 100}%` }}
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

      {showPlaceholder && (
        <div className="border-t border-rule px-4 py-5 md:px-5">
          <p className="eyebrow mb-3">Still storyboard fallback</p>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {storyboard.map((frame, index) => (
              <li key={frame.t} className="border border-rule bg-paper-2 p-3">
                <p className="mono text-[0.7rem] text-ink-muted">
                  Frame {index + 1} · {formatTime(frame.t)}
                </p>
                <p className="mt-2 font-semibold text-ink">{frame.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{frame.caption}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-ink-muted">
            When the file is ready:{' '}
            <a className="text-accent underline" href={demoConfig.files.mp4}>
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
          </p>
        </div>
      )}

      {showTranscript && (
        <div className="border-t border-rule px-4 py-5 md:px-5">
          <h3 className="font-display text-xl text-ink mb-3">Transcript</h3>
          <div className="prose-finura max-h-72 overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed">
            {transcript || 'Transcript placeholder loading…'}
          </div>
        </div>
      )}
    </div>
  );
}
