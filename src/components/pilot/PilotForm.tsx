import { useMemo, useState, type FormEvent } from 'react';

type FormState = {
  name: string;
  email: string;
  organisation: string;
  category: string;
  workflow: string;
  notes: string;
};

const initial: FormState = {
  name: '',
  email: '',
  organisation: '',
  category: '',
  workflow: '',
  notes: '',
};

const categories = [
  'Private bank',
  'Small finance bank',
  'NBFC / HFC',
  'Fintech lender / LSP',
  'Account Aggregator ecosystem',
  'Other / investor intro',
];

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function PilotForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(
      `Pilot request — ${form.organisation || 'Indian BFSI'}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Organisation: ${form.organisation}`,
        `Category: ${form.category}`,
        `Workflow: ${form.workflow}`,
        '',
        form.notes,
      ].join('\n'),
    );
    return `mailto:pilot@finuraai.org?subject=${subject}&body=${body}`;
  }, [form]);

  function validate(next: FormState) {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!next.name.trim()) e.name = 'Name is required.';
    if (!next.email.trim() || !isEmail(next.email)) e.email = 'Enter a valid work email.';
    if (!next.organisation.trim()) e.organisation = 'Organisation is required.';
    if (!next.category) e.category = 'Choose a category.';
    if (!next.workflow.trim()) e.workflow = 'Tell us which agent workflow you want governed.';
    return e;
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-ok bg-ok-soft p-6 md:p-8" role="status">
        <p className="eyebrow text-ok">Request captured locally</p>
        <h3 className="font-display text-3xl text-ink mt-2">We’ll be in touch.</h3>
        <p className="mt-3 max-w-xl text-ink-soft leading-relaxed">
          This form is client-side only — nothing was sent to a server. Open your
          mail client to deliver the same details, or write us directly.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={mailto} className="btn btn-primary">
            Open mailto fallback
          </a>
          <a href="mailto:pilot@finuraai.org" className="btn btn-secondary">
            pilot@finuraai.org
          </a>
        </div>
      </div>
    );
  }

  return (
    <form className="border border-ink/15 bg-paper" onSubmit={onSubmit} noValidate>
      <div className="border-b border-rule px-4 py-3 md:px-5">
        <p className="eyebrow">Pilot request</p>
        <h3 className="font-display text-2xl text-ink mt-1">
          Bring one agent workflow
        </h3>
        <p className="mt-2 text-sm text-ink-muted">
          Client-side only. On submit we show a confirmation and a mailto fallback —
          no backend yet.
        </p>
      </div>

      <div className="grid gap-4 p-4 md:grid-cols-2 md:p-5">
        {(
          [
            ['name', 'Your name', 'text'],
            ['email', 'Work email', 'email'],
            ['organisation', 'Organisation', 'text'],
          ] as const
        ).map(([key, label, type]) => (
          <label key={key} className="block text-sm">
            <span className="mb-1.5 block font-medium text-ink">{label}</span>
            <input
              type={type}
              name={key}
              value={form[key]}
              onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
              className="w-full border border-rule bg-paper px-3 py-2.5 text-ink outline-none focus:border-ink"
              aria-invalid={Boolean(errors[key])}
              aria-describedby={errors[key] ? `${key}-error` : undefined}
              required
            />
            {errors[key] ? (
              <span id={`${key}-error`} className="mt-1 block text-xs text-stop">
                {errors[key]}
              </span>
            ) : null}
          </label>
        ))}

        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Institution category</span>
          <select
            name="category"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            className="w-full border border-rule bg-paper px-3 py-2.5 text-ink outline-none focus:border-ink"
            aria-invalid={Boolean(errors.category)}
            required
          >
            <option value="">Select…</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.category ? (
            <span className="mt-1 block text-xs text-stop">{errors.category}</span>
          ) : null}
        </label>

        <label className="block text-sm md:col-span-2">
          <span className="mb-1.5 block font-medium text-ink">
            Which agent workflow should we govern first?
          </span>
          <input
            type="text"
            name="workflow"
            value={form.workflow}
            onChange={(e) => setForm((f) => ({ ...f, workflow: e.target.value }))}
            placeholder="e.g. card/UPI refunds, collections reminders"
            className="w-full border border-rule bg-paper px-3 py-2.5 text-ink outline-none focus:border-ink"
            aria-invalid={Boolean(errors.workflow)}
            required
          />
          {errors.workflow ? (
            <span className="mt-1 block text-xs text-stop">{errors.workflow}</span>
          ) : null}
        </label>

        <label className="block text-sm md:col-span-2">
          <span className="mb-1.5 block font-medium text-ink">Anything else?</span>
          <textarea
            name="notes"
            rows={4}
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            className="w-full border border-rule bg-paper px-3 py-2.5 text-ink outline-none focus:border-ink"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-rule px-4 py-4 md:px-5">
        <button type="submit" className="btn btn-primary">
          Request a pilot conversation
        </button>
        <a href={mailto} className="btn btn-secondary">
          Or email us instead
        </a>
      </div>
    </form>
  );
}
