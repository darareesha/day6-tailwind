import { cn } from '../../utils/classNames';

/**
 * Tabs — receives an array (`tabs`), a primitive (`activeTab`) and a
 * callback (`onChange`) through props. Holds no state of its own.
 */
export default function Tabs({ tabs, activeTab, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-border">
      {tabs.map((tab) => {
        const isActive = tab.value === activeTab;
        return (
          <button
            key={tab.value}
            onClick={() => onChange?.(tab.value)}
            className={cn(
              'relative px-4 py-2.5 text-sm font-medium text-text-secondary transition-colors duration-150 hover:text-text',
              isActive && 'text-rose'
            )}
          >
            {tab.label}
            {isActive && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-rose" />}
          </button>
        );
      })}
    </div>
  );
}
