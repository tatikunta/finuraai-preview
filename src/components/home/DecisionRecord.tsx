import { useEffect, useState } from 'react';

const steps = [
  {
    stage: 'Perceive',
    time: '12:04:58',
    hash: '#a41f…09c2',
    body: 'Untrusted borrower email asks to change refund account.',
    tone: 'default' as const,
  },
  {
    stage: 'Plan',
    time: '12:05:01',
    hash: '#7d03…e118',
    body: 'Agent proposes refund of ₹4,200 to account ending 7741.',
    tone: 'default' as const,
  },
  {
    stage: 'Reason',
    time: '12:05:02',
    hash: '#c91b…4aa0',
    body: 'Payout is not the borrower’s own account. RBI Digital Lending Directions 2025, para 9. Policy refunds-v2026.12.1 pinned.',
    tone: 'prove' as const,
  },
  {
    stage: 'Stopped',
    time: '12:05:02',
    hash: '#e2f0…11ab',
    body: 'Stopped before execution. Bank API not called. Logged.',
    tone: 'stop' as const,
  },
];

export default function DecisionRecord() {
  const [visible, setVisible] = useState(1);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setVisible(steps.length);
      return;
    }
    setVisible(1);
    const timers = steps.map((_, i) =>
      window.setTimeout(() => setVisible(i + 1), 700 + i * 900),
    );
    return () => timers.forEach(clearTimeout);
  }, [reduceMotion]);

  return (
    <aside
      className="border border-ink/15 bg-paper shadow-[4px_4px_0_0_rgba(23,17,14,0.06)]"
      aria-label="Illustrative decision record"
    >
      <div className="flex items-start justify-between gap-3 border-b border-rule px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-ink">
            Demo NBFC servicing agent · session 0412
          </p>
          <p className="mono mt-1 text-[0.7rem] text-ink-muted">
            Model proposes → FINURA decides → bank systems act
          </p>
        </div>
        <span className="label-box shrink-0">Illustrative data</span>
      </div>

      <ol className="divide-y divide-rule">
        {steps.map((step, index) => {
          const shown = index < visible;
          return (
            <li
              key={step.stage}
              className={[
                'px-4 py-3 transition-opacity duration-500',
                shown ? 'opacity-100' : 'opacity-0',
                step.tone === 'prove' ? 'bg-accent-soft/70' : '',
                step.tone === 'stop' ? 'bg-accent text-white' : '',
              ].join(' ')}
              aria-hidden={!shown}
            >
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                <span
                  className={[
                    'text-[0.7rem] font-semibold uppercase tracking-[0.08em]',
                    step.tone === 'stop' ? 'text-white/85' : 'text-ink-muted',
                  ].join(' ')}
                >
                  {step.stage}
                </span>
                <span
                  className={[
                    'mono text-[0.7rem]',
                    step.tone === 'stop' ? 'text-white/75' : 'text-ink-faint',
                  ].join(' ')}
                >
                  {step.time} IST · {step.hash}
                </span>
              </div>
              <p
                className={[
                  'text-sm leading-snug',
                  step.tone === 'stop' ? 'font-semibold text-white' : 'text-ink-soft',
                ].join(' ')}
              >
                {step.body}
              </p>
            </li>
          );
        })}
      </ol>

      <div className="grid grid-cols-1 gap-2 border-t border-rule px-4 py-3 sm:grid-cols-3">
        {['Record every step', 'Prove the reason', 'Stop what looks wrong'].map(
          (label) => (
            <p
              key={label}
              className="border-b border-accent/50 pb-1 text-[0.75rem] font-medium text-ink-soft"
            >
              {label}
            </p>
          ),
        )}
      </div>
    </aside>
  );
}
