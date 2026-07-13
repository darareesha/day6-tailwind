import { cva } from 'class-variance-authority';
import { cn } from '../../utils/classNames';

const toast = cva('flex min-w-[260px] items-center gap-3 rounded-xl border px-4 py-3 shadow-lg', {
  variants: {
    type: {
      success: 'bg-success-bg border-emerald-200 text-success-text',
      error: 'bg-danger-bg border-red-200 text-danger-text',
      info: 'bg-info-bg border-powder text-info-text',
      warning: 'bg-warning-bg border-amber-200 text-warning-text',
    },
  },
  defaultVariants: { type: 'info' },
});

/**
 * Toast — purely presentational. Rendered by <ToastProvider /> for real,
 * triggered via the useToast() hook.
 */
export default function Toast({ type = 'info', children, onClose }) {
  return (
    <div className={cn(toast({ type }))}>
      <span className="flex-1 text-sm">{children}</span>
      {onClose && (
        <button onClick={onClose} className="border-none bg-transparent text-inherit opacity-60 hover:opacity-100" aria-label="Dismiss">
          ✕
        </button>
      )}
    </div>
  );
}
