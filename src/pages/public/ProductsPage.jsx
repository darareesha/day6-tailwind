import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ArrowUpDown } from 'lucide-react';

import Card from '../../components/Card/Card';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import Input from '../../components/Input/Input';
import EmptyState from '../../components/EmptyState/EmptyState';
import ErrorState from '../../components/ErrorState/ErrorState';
import Dropdown from '../../components/Dropdown/Dropdown';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import Pagination from '../../components/Pagination/Pagination';
import CardGridSkeleton from '../../components/Skeleton/CardGridSkeleton';

import { categories, statusOptions, sortOptions, limitOptions, getStatus, storeCurrency } from '../../constants/catalog';
import { fetchProducts } from '../../services/productService';
import { formatPrice } from '../../utils/currency';
import { useFetch } from '../../hooks/useFetch';
import { useDebounce } from '../../hooks/useDebounce';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const DEFAULT_LIMIT = 12;
const DEFAULT_SORT = 'name-asc';
const SELECT_CLASS =
  'cursor-pointer rounded-lg border border-border bg-surface px-3 py-2 text-[0.8125rem] text-text focus:outline-none focus:border-rose focus:ring-[3px] focus:ring-rose/15';

export default function ProductsPage() {
  useDocumentTitle('Products');

  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'all';
  const stockStatus = searchParams.get('status') || 'all';
  const sort = searchParams.get('sort') || DEFAULT_SORT;
  const limit = Number(searchParams.get('limit')) || DEFAULT_LIMIT;
  const page = Number(searchParams.get('page')) || 1;

  const [searchInput, setSearchInput] = useState(search);
  const debouncedSearch = useDebounce(searchInput, 400);

  useEffect(() => {
    if (debouncedSearch === search) return;
    updateFilters({ search: debouncedSearch });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  function updateFilters(patch) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(patch).forEach(([key, value]) => {
          if (!value || value === 'all') {
            next.delete(key);
          } else {
            next.set(key, String(value));
          }
        });
        next.delete('page');
        return next;
      },
      { replace: true }
    );
  }

  function goToPage(nextPage) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (nextPage <= 1) {
        next.delete('page');
      } else {
        next.set('page', String(nextPage));
      }
      return next;
    });
  }

  function resetFilters() {
    setSearchInput('');
    setSearchParams(new URLSearchParams(), { replace: true });
  }

  const { status: fetchStatus, data, error, refetch } = useFetch(
    (signal) => fetchProducts({ search, category, status: stockStatus, page, limit, sort, signal }),
    [search, category, stockStatus, page, limit, sort]
  );

  const activeSort = sortOptions.find((option) => option.value === sort) || sortOptions[0];
  const hasActiveFilters = Boolean(search || category !== 'all' || stockStatus !== 'all' || sort !== DEFAULT_SORT);

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Products' }]} />

      <div>
        <h1 className="text-2xl font-bold text-text">All toys</h1>
        <p className="mt-1 text-[0.9375rem] text-text-secondary">
          {fetchStatus === 'success'
            ? `${data.total} toy${data.total === 1 ? '' : 's'} found`
            : 'Browse the full Toy Chest catalog.'}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Input
          leftIcon={<Search size={15} />}
          placeholder="Search toys..."
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          containerClassName="min-w-52 flex-1 basis-60"
          aria-label="Search toys"
        />

        <select value={category} onChange={(event) => updateFilters({ category: event.target.value })} className={SELECT_CLASS} aria-label="Filter by category">
          <option value="all">All categories</option>
          {categories.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select value={stockStatus} onChange={(event) => updateFilters({ status: event.target.value })} className={SELECT_CLASS} aria-label="Filter by availability">
          <option value="all">All availability</option>
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <Dropdown
          align="right"
          trigger={
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2 text-[0.8125rem] text-text hover:bg-muted" type="button">
              <ArrowUpDown size={14} />
              {activeSort.label}
            </button>
          }
          items={sortOptions.map((option) => ({
            label: option.label,
            onClick: () => updateFilters({ sort: option.value }),
          }))}
        />

        <select value={limit} onChange={(event) => updateFilters({ limit: event.target.value })} className={SELECT_CLASS} aria-label="Results per page">
          {limitOptions.map((option) => (
            <option key={option} value={option}>
              {option} / page
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={resetFilters}>
            Reset filters
          </Button>
        )}
      </div>

      {fetchStatus === 'loading' && <CardGridSkeleton count={limit > 8 ? 8 : limit} />}

      {fetchStatus === 'error' && <ErrorState description={error} onRetry={refetch} />}

      {fetchStatus === 'success' && data.items.length === 0 && (
        <EmptyState
          variant="no-results"
          description="Try a different search term or clear your filters."
          onClearFilters={hasActiveFilters ? resetFilters : undefined}
        />
      )}

      {fetchStatus === 'success' && data.items.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((product) => {
              const statusMeta = getStatus(product.status);
              return (
                <Link key={product.id} to={`/products/${product.id}`} className="text-inherit no-underline">
                  <Card variant="interactive" className="flex flex-col gap-2">
                    <div className="flex items-start justify-between">
                      <span className="text-3xl" aria-hidden="true">
                        {product.emoji}
                      </span>
                      <Badge variant={statusMeta?.badgeVariant || 'default'}>{statusMeta?.label || product.status}</Badge>
                    </div>
                    <p className="text-sm font-semibold text-text">{product.name}</p>
                    <p className="line-clamp-2 text-[0.8125rem] text-text-secondary">{product.description}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-base font-bold text-text">{formatPrice(product.price, storeCurrency)}</span>
                      <span className="text-[0.8125rem] font-medium text-text-secondary">★ {product.rating.toFixed(1)}</span>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>

          <Pagination page={data.page} totalPages={data.totalPages} onPageChange={goToPage} />
        </>
      )}
    </div>
  );
}
