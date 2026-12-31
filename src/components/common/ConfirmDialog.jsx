import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}) {
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    cancelRef.current?.focus();
    const handleKey = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
    >
      <div className="w-full max-w-md rounded-[24px] bg-surface dark:bg-dark-surface p-6 shadow-(--shadow-float) border border-ink/10 dark:border-white/10">
        <div className="flex items-start justify-between gap-4">
          <h2 id="confirm-dialog-title" className="font-display text-xl font-bold text-ink dark:text-dark-text">
            {title}
          </h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close dialog"
            className="flex h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-ink/5 dark:hover:bg-white/10"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <p id="confirm-dialog-desc" className="mt-2 text-sm text-muted dark:text-dark-muted">
          {message}
        </p>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className="min-h-[44px] rounded-full border border-ink/15 dark:border-white/15 px-5 py-2 text-sm font-semibold text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/5 transition"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[44px] rounded-full bg-flame px-5 py-2 text-sm font-semibold text-ink hover:brightness-95 transition"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
