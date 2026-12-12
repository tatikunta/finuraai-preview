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
  'IT / SaaS operations',
  'Customer support',
  'Finance operations',
  'Healthcare / insurance admin',
  'Other',
];

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

const fieldClass =
  'h-11 w-full rounded-md bg-white px-3 text-[15px] text-ink outline-none ring-1 ring-line-strong focus:ring-2 focus:ring-orange-600';

export default function PilotForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Pilot request — ${form.organisation || 'FINURA'}`);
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
      <div className="rounded-md bg-ok-soft p-6" role="status">
        <h3 className="font-display text-[28px] leading-[1.2] tracking-[-0.025em] text-heading">
          We’ll be in touch.
        </h3>
        <p className="mt-3 max-w-xl text-[16px] leading-[1.5] text-ink-muted">
          This form is client-side only — nothing was sent to a server. Open your mail client
          to deliver the same details, or write us directly.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={mailto} className="btn btn-primary">
            Open mailto fallback
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          <a href="mailto:pilot@finuraai.org" className="btn btn-secondary">
            pilot@finuraai.org
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="mb-6">
        <h3 className="font-display text-[24px] leading-[1.2] tracking-[-0.02em] text-heading">
          Request a pilot conversation
        </h3>
        <p className="mt-2 text-[13px] leading-[1.45] text-ink-muted">
          Client-side only. On submit we show a confirmation and a mailto fallback — no backend
          yet.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {(
          [
            ['name', 'Your name', 'text'],
            ['email', 'Work email', 'email'],
            ['organisation', 'Organisation', 'text'],
          ] as const
        ).map(([key, label, type]) => (
          <label key={key} className="block text-[14px]">
            <span className="mb-1.5 block font-medium text-ink">{label}</span>
            <input
              type={type}
              name={key}
              value={form[key]}
              onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
              className={fieldClass}
              aria-invalid={Boolean(errors[key])}
              aria-describedby={errors[key] ? `${key}-error` : undefined}
              required
            />
            {errors[key] ? (
              <span id={`${key}-error`} className="mt-1 block text-[13px] text-stop">
                {errors[key]}
              </span>
            ) : null}
          </label>
        ))}

        <label className="block text-[14px]">
          <span className="mb-1.5 block font-medium text-ink">Organisation type</span>
          <select
            name="category"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            className={fieldClass}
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
            <span className="mt-1 block text-[13px] text-stop">{errors.category}</span>
          ) : null}
        </label>

        <label className="block text-[14px] md:col-span-2">
          <span className="mb-1.5 block font-medium text-ink">
            Which agent workflow should we govern first?
          </span>
          <input
            type="text"
            name="workflow"
            value={form.workflow}
            onChange={(e) => setForm((f) => ({ ...f, workflow: e.target.value }))}
            placeholder="e.g. ticket triage, ops automation, approvals"
            className={fieldClass}
            aria-invalid={Boolean(errors.workflow)}
            required
          />
          {errors.workflow ? (
            <span className="mt-1 block text-[13px] text-stop">{errors.workflow}</span>
          ) : null}
        </label>

        <label className="block text-[14px] md:col-span-2">
          <span className="mb-1.5 block font-medium text-ink">Anything else?</span>
          <textarea
            name="notes"
            rows={4}
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            className="min-h-[7rem] w-full rounded-md bg-white px-3 py-2.5 text-[15px] text-ink outline-none ring-1 ring-line-strong focus:ring-2 focus:ring-orange-600"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-primary btn-lg">
          Request a pilot
          <span className="arrow" aria-hidden="true">
            ↗
          </span>
        </button>
        <a href={mailto} className="btn btn-secondary">
          Or email us instead
        </a>
      </div>
    </form>
  );
}
