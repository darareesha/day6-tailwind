import { cva } from 'class-variance-authority';
import { cn } from '../../utils/classNames';

const spinner = cva('inline-block rounded-full border-solid animate-spin border-rose/25 border-t-rose', {
  variants: {
    size: {
      xs: 'w-3.5 h-3.5 border-2',
      sm: 'w-4 h-4 border-2',
      md: 'w-6 h-6 border-2',
      lg: 'w-8 h-8 border-[3px]',
      xl: 'w-10 h-10 border-4',
    },
    inverted: {
      true: 'border-white/35 border-t-white',
    },
  },
  defaultVariants: { size: 'md' },
});

export default function Loader({ size = 'md', label, inverted = false, className = '' }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        role="status"
        aria-label={label || 'Loading'}
        className={cn(spinner({ size, inverted }), className)}
      />
      {label && <span className="text-sm text-text-secondary">{label}</span>}
    </span>
  );
}
