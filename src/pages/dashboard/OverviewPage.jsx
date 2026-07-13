import { Link, useOutletContext } from 'react-router-dom';
import { Package, Users, Star, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

import Card from '../../components/Card/Card';
import Badge from '../../components/Badge/Badge';
import ErrorState from '../../components/ErrorState/ErrorState';
import StatCard from '../../components/StatCard/StatCard';
import StatCardSkeleton from '../../components/Skeleton/StatCardSkeleton';
import Skeleton from '../../components/Skeleton/Skeleton';
import PageContainer from '../../components/PageContainer/PageContainer';
import { getStatus } from '../../constants/catalog';
import { fetchAnalyticsSummary } from '../../services/analyticsService';
import { formatPrice } from '../../utils/currency';
import { useFetch } from '../../hooks/useFetch';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function OverviewPage() {
  useDocumentTitle('Dashboard');
  const { user, settings } = useOutletContext();

  const { status, data, error, refetch } = useFetch((signal) => fetchAnalyticsSummary({ signal }), []);

  const stats = data
    ? [
        { icon: Package, label: 'Total products', value: data.totalProducts, delta: data.deltas.totalProducts },
        { icon: Users, label: 'Team members', value: data.totalUsers, delta: data.deltas.totalUsers },
        {
          icon: Star,
          label: 'Average rating',
          value: data.averageRating.toFixed(1),
          delta: data.deltas.averageRating,
        },
        {
          icon: AlertTriangle,
          label: 'Needs attention',
          value: data.lowStockCount,
          delta: data.deltas.lowStockCount,
        },
      ]
    : [];

  return (
    <PageContainer>
      <div>
        <h1 className="text-2xl font-bold text-text">
          Welcome back, {status === 'success' ? user.name.split(' ')[0] : '…'}
        </h1>
        <p className="mt-1 text-[0.9375rem] text-text-secondary">Here's how the shop is doing today.</p>
      </div>

      {status === 'loading' && (
        <>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <StatCardSkeleton key={i} />
            ))}
          </div>
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
            <Skeleton className="h-4 w-32" />
            <Skeleton variant="rect" className="mt-4 h-48 w-full" />
          </div>
        </>
      )}

      {status === 'error' && <ErrorState description={error} onRetry={refetch} />}

      {status === 'success' && (
        <>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <StatCard
                key={stat.label}
                icon={stat.icon}
                label={stat.label}
                value={stat.value}
                deltaPct={stat.delta?.deltaPct}
                trend={data.trend}
              />
            ))}
          </div>

          <Card title="Inventory value trend" description="Last 14 days (mocked — see analyticsService.js)">
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.trend.map((v, i) => ({ day: i + 1, value: v }))}>
                  <defs>
                    <linearGradient id="overviewTrendFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-rose)" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="var(--color-rose)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} width={36} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '0.75rem',
                      fontSize: '0.8125rem',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="var(--color-rose)"
                    strokeWidth={2}
                    fill="url(#overviewTrendFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Recently added" description="The newest products in the catalog" className="pb-2">
            <div className="flex flex-col gap-1">
              {data.recentProducts.map((product) => {
                const statusMeta = getStatus(product.status);
                return (
                  <Link
                    key={product.id}
                    to={`/products/${product.id}`}
                    className="grid grid-cols-[2rem_1fr_auto_auto] items-center gap-3 rounded-lg px-2 py-2.5 no-underline text-inherit transition-colors duration-150 hover:bg-muted"
                  >
                    <span className="text-xl" aria-hidden="true">
                      {product.emoji}
                    </span>
                    <span className="text-sm font-medium text-text">{product.name}</span>
                    <Badge variant={statusMeta?.badgeVariant || 'default'}>{statusMeta?.label}</Badge>
                    <span className="text-[0.8125rem] font-semibold text-text-secondary">
                      {formatPrice(product.price, settings.currency)}
                    </span>
                  </Link>
                );
              })}
            </div>
          </Card>
        </>
      )}
    </PageContainer>
  );
}
