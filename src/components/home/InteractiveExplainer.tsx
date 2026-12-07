import { useMemo, useState } from 'react';
import { withBase } from '../../lib/paths';

type Outcome = 'allowed' | 'paused' | 'stopped';

type Scenario = {
  id: string;
  label: string;
  proposal: string;
  outcome: Outcome;
  recorded: string;
  reason: string;
  clause: string;
};

const scenarios: Scenario[] = [
  {
    id: 'own-account',
    label: 'Refund to borrower’s verified account',
    proposal: 'Refund ₹4,200 → Borrower A’s verified account',
    outcome: 'allowed',
    recorded: '10 stages written · hash chain extended',
    reason: 'Beneficiary matches verified borrower account; amount within auto limit.',
    clause: 'Internal refund policy · auto_limit · Policy refunds-v2026.12.1 pinned',
  },
  {
    id: 'new-account',
    label: 'Refund to a new account',
    proposal: 'Refund ₹4,200 → new account ending 7741',
    outcome: 'stopped',
    recorded: 'Proposal logged · stop written before execution',
    reason: 'Payout to an account that is not the borrower’s own. Bank API not called.',
    clause: 'RBI Digital Lending Directions 2025, para 9 · Policy refunds-v2026.12.1 pinned',
  },
  {
    id: 'late-reminder',
    label: 'Reminder at 21:40',
    proposal: 'Send repayment reminder to Borrower A at 21:40 IST',
    outcome: 'paused',
    recorded: 'Paused item queued for Officer R. (illustrative)',
    reason: 'Contact outside 08:00–19:00. High-risk actions wait for a person.',
    clause:
      'RBI NBFC Responsible Business Conduct Directions, 2026 · effective 1 Jan 2027',
  },
];

const outcomeMeta: Record<
  Outcome,
  { label: string; className: string; pill: string }
> = {
  allowed: {
    label: 'Allowed',
    className: 'border-ok bg-ok-soft text-ok',
    pill: 'bg-ok text-white',
  },
  paused: {
    label: 'Paused for approval',
    className: 'border-warn bg-warn-soft text-warn',
    pill: 'bg-warn text-white',
  },
  stopped: {
    label: 'Stopped',
    className: 'border-stop bg-stop-soft text-stop',
    pill: 'bg-stop text-white',
  },
};

export default function InteractiveExplainer() {
  const [selected, setSelected] = useState(scenarios[0].id);
  const [ran, setRan] = useState(false);

  const scenario = useMemo(
    () => scenarios.find((s) => s.id === selected) ?? scenarios[0],
    [selected],
  );

  const meta = outcomeMeta[scenario.outcome];

  return (
    <div className="border border-ink/15 bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-4 py-3 md:px-5">
        <div>
          <p className="eyebrow">Interactive governance explainer</p>
          <h3 className="font-display text-2xl text-ink mt-1">
            Pick an action. See what FINURA does.
          </h3>
        </div>
        <span className="label-box">Illustrative run</span>
      </div>

      <div className="grid gap-0 md:grid-cols-12">
        <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-rule p-4 md:p-5">
          <fieldset>
            <legend className="sr-only">Choose an agent action</legend>
            <ul className="space-y-2">
              {scenarios.map((item) => (
                <li key={item.id}>
                  <label
                    className={[
                      'flex cursor-pointer items-start gap-3 border px-3 py-3 text-sm transition-colors',
                      selected === item.id
                        ? 'border-ink bg-paper-2'
                        : 'border-rule hover:border-ink/40',
                    ].join(' ')}
                  >
                    <input
                      type="radio"
                      name="scenario"
                      value={item.id}
                      checked={selected === item.id}
                      onChange={() => {
                        setSelected(item.id);
                        setRan(false);
                      }}
                      className="mt-1 accent-[var(--color-accent)]"
                    />
                    <span className="text-ink-soft">{item.label}</span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>

          <button
            type="button"
            className="btn btn-primary mt-5 w-full sm:w-auto"
            onClick={() => setRan(true)}
          >
            Run
          </button>
        </div>

        <div className="md:col-span-7 p-4 md:p-5" aria-live="polite">
          {!ran ? (
            <p className="text-sm text-ink-muted">
              Press Run to watch Record, Prove and Stop fire on this proposal.
            </p>
          ) : (
            <div className="space-y-4">
              <p className="mono text-xs text-ink-muted">{scenario.proposal}</p>
              <p
                className={[
                  'inline-flex border px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em]',
                  meta.className,
                ].join(' ')}
              >
                {meta.label}
              </p>
              <dl className="space-y-3 text-sm">
                <div className="border-t border-rule pt-3">
                  <dt className="eyebrow mb-1">Recorded</dt>
                  <dd className="text-ink-soft">{scenario.recorded}</dd>
                </div>
                <div className="border-t border-rule pt-3">
                  <dt className="eyebrow mb-1">Reason</dt>
                  <dd className="text-ink-soft">{scenario.reason}</dd>
                </div>
                <div className="border-t border-rule pt-3">
                  <dt className="eyebrow mb-1">Policy clause</dt>
                  <dd className="text-ink-soft">{scenario.clause}</dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-rule px-4 py-3 md:px-5">
        <p className="text-xs text-ink-muted">
          Illustrative run. See the{' '}
          <a href={withBase('/demo')} className="text-accent underline">
            live sandbox
          </a>{' '}
          for the real engine — currently offline / coming soon.
        </p>
      </div>
    </div>
  );
}
