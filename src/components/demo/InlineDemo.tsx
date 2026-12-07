import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { demoConfig, type DemoChapter } from '../../lib/demo';

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function InlineDemo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(demoConfig.durationSeconds);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [mediaError, setMediaError] = useState(false);
  const [chapters, setChapters] = useState<DemoChapter[]>(demoConfig.chapters);
  const captionsId = useId();

  useEffect(() => {
    fetch(demoConfig.files.chapters)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data)) setChapters(data as DemoChapter[]);
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const track = video.textTracks[0];
    if (track) track.mode = captionsOn ? 'showing' : 'hidden';
  }, [captionsOn, mediaError, playing]);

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
    if (video.paused) void video.play();
    else video.pause();
  }

  function seek(time: number) {
    const video = videoRef.current;
    if (!video || mediaError || !demoConfig.ready) return;
    video.currentTime = time;
    setCurrent(time);
  }

  if (!demoConfig.ready || mediaError) {
    return (
      <div className="overflow-hidden bg-paper/80">
        <img
          src={demoConfig.files.poster}
          alt=""
          className="aspect-video w-full object-cover"
          width={1920}
          height={1080}
        />
        <p className="px-4 py-3 text-sm text-ink-muted">Demo video unavailable.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden bg-paper/80">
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
          if (e.currentTarget.error) setMediaError(true);
        }}
      >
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

      <div className="flex flex-col gap-2 border-t border-[rgba(183,84,25,0.12)] px-3 py-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="btn btn-primary text-sm px-3 min-h-10" onClick={togglePlay}>
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className="btn btn-secondary text-sm px-3 min-h-10"
            onClick={() => setCaptionsOn((v) => !v)}
            aria-pressed={captionsOn}
          >
            Captions {captionsOn ? 'on' : 'off'}
          </button>
          <p className="mono text-xs text-ink-muted sm:ml-auto">
            {formatTime(current)} / {formatTime(duration)}
          </p>
        </div>
        <label className="sr-only" htmlFor="inline-chapter">
          Jump to chapter
        </label>
        <select
          id="inline-chapter"
          className="w-full rounded-[2px] border border-[rgba(183,84,25,0.22)] bg-[rgba(250,247,242,0.9)] px-2 py-2 text-sm text-ink outline-none focus:border-[#9a4413] sm:max-w-sm"
          value={activeChapter?.t ?? 0}
          onChange={(e) => seek(Number(e.target.value))}
        >
          {chapters.map((chapter) => (
            <option key={chapter.t} value={chapter.t}>
              {formatTime(chapter.t)} · {chapter.title}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
