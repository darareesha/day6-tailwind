import { cn } from '../../utils/classNames';

export default function PageContainer({ children, className = '' }) {
  return <div className={cn('mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:py-8', className)}>{children}</div>;
}
