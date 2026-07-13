import { cva } from 'class-variance-authority';
import { cn } from '../../utils/classNames';

const avatar = cva(
  'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-blush font-semibold text-rose-contrast',
  {
    variants: {
      size: {
        xs: 'w-6 h-6 text-[0.625rem]',
        sm: 'w-8 h-8 text-xs',
        md: 'w-10 h-10 text-sm',
        lg: 'w-14 h-14 text-base',
        xl: 'w-20 h-20 text-lg',
      },
    },
    defaultVariants: { size: 'md' },
  }
);

const STATUS_COLOR = {
  online: 'bg-emerald-500',
  offline: 'bg-gray-300',
  busy: 'bg-danger',
};

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
}

export default function Avatar({ src, name = '', size = 'md', status, className = '' }) {
  const isSmall = size === 'xs' || size === 'sm';

  return (
    <span className={cn(avatar({ size }), className)}>
      {src ? (
        <img src={src} alt={name || 'avatar'} className="h-full w-full object-cover" />
      ) : (
        <span>{getInitials(name) || '?'}</span>
      )}

      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 rounded-full shadow-[0_0_0_2px_var(--color-surface)]',
            isSmall ? 'w-2 h-2' : 'w-3 h-3',
            STATUS_COLOR[status] || STATUS_COLOR.offline
          )}
        />
      )}
    </span>
  );
}
