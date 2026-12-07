import { useEffect, useId, useRef, useState } from 'react';
import { withBase } from '../../lib/paths';
import DemoPlayer from './DemoPlayer';

declare global {
  interface Window {
    __finuraOpenDemo?: () => void;
  }
}

export default function DemoModal() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const openDemo = () => {
      previouslyFocused.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    window.__finuraOpenDemo = openDemo;

    const buttons = document.querySelectorAll('[data-open-demo]');
    const onClick = (event: Event) => {
      event.preventDefault();
      openDemo();
    };
    buttons.forEach((btn) => btn.addEventListener('click', onClick));

    const onHash = () => {
      if (window.location.hash === '#demo' || window.location.hash === '#video') {
        openDemo();
      }
    };
    onHash();
    window.addEventListener('hashchange', onHash);

    return () => {
      buttons.forEach((btn) => btn.removeEventListener('click', onClick));
      window.removeEventListener('hashchange', onHash);
      delete window.__finuraOpenDemo;
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    const focusables = dialog?.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    focusables?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      previouslyFocused.current?.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-stretch justify-center bg-ink/55 p-0 md:items-center md:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex h-full w-full max-w-5xl flex-col overflow-hidden bg-paper shadow-2xl md:h-auto md:max-h-[92vh]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3">
          <h2 id={titleId} className="font-display text-xl text-ink">
            How FINURA governs an AI agent
          </h2>
          <button
            type="button"
            className="btn btn-secondary px-3"
            onClick={() => setOpen(false)}
          >
            Close
          </button>
        </div>
        <div className="overflow-y-auto">
          <DemoPlayer autoFocusPlay compact />
          <div className="border-t border-rule px-4 py-4 text-sm text-ink-muted">
            Prefer a dedicated page?{' '}
            <a href={withBase('/demo#video')} className="text-accent underline">
              Open /demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
