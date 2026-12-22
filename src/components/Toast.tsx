import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div className="fixed bottom-gutter-lg left-1/2 -translate-x-1/2 z-50 pointer-events-none toast-animate">
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-auto inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-success-container text-on-success-container shadow-lg border border-success/20 whitespace-nowrap"
      >
        <CheckCircle2 className="w-[18px] h-[18px] text-success shrink-0" aria-hidden="true" />
        <span className="font-body text-body-md">{message}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss feedback"
          className="inline-flex items-center justify-center w-6 h-6 rounded-full hover:bg-surface-container-lowest/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success transition-colors duration-150 ease-stitch cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
