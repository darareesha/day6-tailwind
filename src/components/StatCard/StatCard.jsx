import { TrendingUp, TrendingDown } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { cn } from '../../utils/classNames';

export default function StatCard({ icon: Icon, label, value, deltaPct, trend }) {
  const hasDelta = typeof deltaPct === 'number';
  const isUp = deltaPct >= 0;

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start justify-between gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted text-rose">
          {Icon && <Icon size={18} />}
        </div>
        {hasDelta && (
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
              isUp ? 'bg-success-bg text-success-text' : 'bg-danger-bg text-danger-text'
            )}
            title="vs. previous period"
          >
            {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(deltaPct)}%
          </span>
        )}
      </div>

      <p className="mt-4 text-2xl font-semibold text-text">{value}</p>
      <p className="mt-1 text-sm text-text-secondary">{label}</p>

      {trend && trend.length > 1 && (
        <div className="mt-3 h-10" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trend.map((v, i) => ({ i, v }))} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
              <Area
                type="monotone"
                dataKey="v"
                stroke="var(--color-rose)"
                strokeWidth={2}
                fill="var(--color-rose)"
                fillOpacity={0.15}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
