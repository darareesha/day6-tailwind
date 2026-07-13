import { cva } from 'class-variance-authority';
import { cn } from '../../utils/classNames';

const skeleton = cva('animate-pulse bg-muted', {
  variants: {
    variant: {
      text: 'rounded-md h-3',
      circle: 'rounded-full',
      rect: 'rounded-lg',
    },
  },
  defaultVariants: { variant: 'text' },
});

export default function Skeleton({ variant = 'text', className = '', style, ...rest }) {
  return (
    <span
      aria-hidden="true"
      className={cn(skeleton({ variant }), 'block', className)}
      style={style}
      {...rest}
    />
  );
}
