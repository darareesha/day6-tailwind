import { LayoutGrid, Table2 } from 'lucide-react';
import { cn } from '../../utils/classNames';

export default function ViewToggle({ mode, onChange }) {
  return (
    <div className="inline-flex shrink-0 overflow-hidden rounded-lg border border-border" role="group" aria-label="Change view">
      <button
        type="button"
        onClick={() => onChange('card')}
        className={cn(
          'flex items-center gap-1.5 bg-surface px-3 py-2 text-[0.8125rem] font-medium text-text-secondary transition-colors duration-150 hover:bg-muted',
          mode === 'card' && 'bg-rose text-white hover:bg-rose'
        )}
        aria-pressed={mode === 'card'}
      >
        <LayoutGrid size={14} />
        Cards
      </button>
      <button
        type="button"
        onClick={() => onChange('table')}
        className={cn(
          'flex items-center gap-1.5 bg-surface px-3 py-2 text-[0.8125rem] font-medium text-text-secondary transition-colors duration-150 hover:bg-muted',
          mode === 'table' && 'bg-rose text-white hover:bg-rose'
        )}
        aria-pressed={mode === 'table'}
      >
        <Table2 size={14} />
        Table
      </button>
    </div>
  );
}
