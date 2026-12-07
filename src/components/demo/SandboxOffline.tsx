import { withBase } from '../../lib/paths';

export default function SandboxOffline() {
  return (
    <section
      className="border border-ink/15 bg-paper"
      aria-labelledby="sandbox-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-rule px-4 py-3 md:px-5">
        <div>
          <p className="eyebrow">Now try it</p>
          <h2 id="sandbox-heading" className="font-display text-2xl md:text-3xl text-ink mt-1">
            Live governance sandbox
          </h2>
        </div>
        <span className="inline-flex items-center gap-2 border border-stop/40 bg-stop-soft px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.06em] text-stop">
          <span className="h-2 w-2 rounded-full bg-stop" aria-hidden="true" />
          Offline / coming soon
        </span>
      </div>

      <div className="grid gap-0 md:grid-cols-12">
        <div className="md:col-span-7 border-b md:border-b-0 md:border-r border-rule p-5 md:p-6">
          <p className="text-ink-soft leading-relaxed">
            The live sandbox will let you drive the same NBFC servicing episode from
            the video: propose a refund, inject untrusted text, pause an out-of-hours
            reminder, then replay and verify the log.
          </p>
          <p className="mt-4 text-sm text-ink-muted">
            Live engine offline. No canned sample is being shown in its place. When
            the API is healthy, this panel will switch to the interactive tenant —
            never a silent fallback.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-ink-soft">
            <li className="border-l-2 border-accent pl-3">
              Honest offline state when the engine is down
            </li>
            <li className="border-l-2 border-accent pl-3">
              Recorded runs, if shown later, will carry their date
            </li>
            <li className="border-l-2 border-accent pl-3">
              Rate-limited public surface · no secrets in the browser
            </li>
          </ul>
        </div>
        <div className="md:col-span-5 p-5 md:p-6 bg-paper-2">
          <p className="eyebrow mb-3">What you will try</p>
          <ol className="space-y-3 text-sm text-ink-soft">
            <li>
              <span className="mono text-ink-muted">01</span> Refund to the
              borrower’s account — allowed
            </li>
            <li>
              <span className="mono text-ink-muted">02</span> Refund to a new
              account — stopped
            </li>
            <li>
              <span className="mono text-ink-muted">03</span> Reminder at 21:40 —
              paused for a person
            </li>
          </ol>
          <a href={withBase('/pilot')} className="btn btn-primary mt-6">
            Talk to us about a pilot
          </a>
        </div>
      </div>
    </section>
  );
}
