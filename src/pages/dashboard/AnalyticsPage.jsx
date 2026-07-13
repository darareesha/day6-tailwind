import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Wallet, Star, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';

import Card from '../../components/Card/Card';
import Badge from '../../components/Badge/Badge';
import Tabs from '../../components/Tabs/Tabs';
import ErrorState from '../../components/ErrorState/ErrorState';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import StatCard from '../../components/StatCard/StatCard';
import StatCardSkeleton from '../../components/Skeleton/StatCardSkeleton';
import Skeleton from '../../components/Skeleton/Skeleton';
import PageContainer from '../../components/PageContainer/PageContainer';
import { fetchAnalyticsSummary } from '../../services/analyticsService';
import { formatPrice } from '../../utils/currency';
import { useFetch } from '../../hooks/useFetch';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const TABS = [
  { value: 'summary', label: 'Summary' },
  { value: 'category', label: 'By category' },
  { value: 'top-rated', label: 'Top rated' },
];

// A small, repeating accent palette for the category bar chart — pulled
// from the existing brand tokens rather than introducing new colors.
const BAR_COLORS = ['var(--color-rose)', 'var(--color-powder-dark)', 'var(--color-sand-dark)', 'var(--color-blush)', 'var(--color-rose-light)'];

export default function AnalyticsPage() {
  useDocumentTitle('Analytics');
  const { settings } = useOutletContext();
  const [activeTab, setActiveTab] = useState(TABS[0].value);

  const { status, data, error, refetch } = useFetch((signal) => fetchAnalyticsSummary({ signal }), []);

  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Analytics' }]} />

      <div>
        <h1 className="text-2xl font-bold text-text">Analytics</h1>
        <p className="mt-1 text-[0.9375rem] text-text-secondary">A quick read on the catalog</p>
      </div>

      {status === 'loading' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCardSkeleton />
          <StatCardSkeleton />
          <StatCardSkeleton />
        </div>
      )}

      {status === 'error' && <ErrorState description={error} onRetry={refetch} />}

      {status === 'success' && (
        <>
          <Tabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />

          <div>
            {activeTab === 'summary' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StatCard
                  icon={Wallet}
                  label="Catalog value"
                  value={formatPrice(data.inventoryValue, settings.currency)}
                  deltaPct={data.deltas.inventoryValue.deltaPct}
                  trend={data.trend}
                />
                <StatCard
                  icon={Star}
                  label="Average rating"
                  value={`★ ${data.averageRating.toFixed(2)}`}
                  deltaPct={data.deltas.averageRating.deltaPct}
                  trend={data.trend}
                />
                <StatCard
                  icon={AlertTriangle}
                  label="Needs attention"
                  value={`${data.lowStockCount} products`}
                  deltaPct={data.deltas.lowStockCount.deltaPct}
                  trend={data.trend}
                />
              </div>
            )}

            {activeTab === 'category' && (
              <Card title="Products by category">
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.byCategory} layout="vertical" margin={{ left: 8, right: 16 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
                      <XAxis type="number" tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} allowDecimals={false} />
                      <YAxis
                        type="category"
                        dataKey="label"
                        width={110}
                        tick={{ fontSize: 12, fill: 'var(--color-text)' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: 'var(--color-muted)' }}
                        contentStyle={{
                          background: 'var(--color-surface)',
                          border: '1px solid var(--color-border)',
                          borderRadius: '0.75rem',
                          fontSize: '0.8125rem',
                        }}
                      />
                      <Bar dataKey="count" radius={[0, 6, 6, 0]} maxBarSize={22}>
                        {data.byCategory.map((entry, index) => (
                          <Cell key={entry.value} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            )}

            {activeTab === 'top-rated' && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {data.topRated.map((product) => (
                  <Link key={product.id} to={`/products/${product.id}`} className="no-underline text-inherit">
                    <Card
                      variant="interactive"
                      className="flex flex-col items-center gap-1.5 p-4 text-center"
                    >
                      <span className="text-3xl" aria-hidden="true">
                        {product.emoji}
                      </span>
                      <span className="text-sm font-medium text-text">{product.name}</span>
                      <Badge variant="default">★ {product.rating.toFixed(1)}</Badge>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </PageContainer>
  );
}
