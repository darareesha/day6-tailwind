import { cva } from 'class-variance-authority';
import { cn } from '../../utils/classNames';

const badge = cva('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium leading-none', {
  variants: {
    variant: {
      default: 'bg-misty text-rose-contrast',
      success: 'bg-success-bg text-success-text',
      warning: 'bg-warning-bg text-warning-text',
      danger: 'bg-danger-bg text-danger-text',
      info: 'bg-info-bg text-info-text',
    },
  },
  defaultVariants: { variant: 'default' },
});

export default function Badge({ children, variant = 'default', className = '' }) {
  return <span className={cn(badge({ variant }), className)}>{children}</span>;
}
