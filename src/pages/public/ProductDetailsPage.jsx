import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart } from 'lucide-react';

import Card from '../../components/Card/Card';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import Skeleton from '../../components/Skeleton/Skeleton';
import EmptyState from '../../components/EmptyState/EmptyState';
import ErrorState from '../../components/ErrorState/ErrorState';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';

import { getCategory, getStatus, storeCurrency } from '../../constants/catalog';
import { formatPrice } from '../../utils/currency';
import { fetchProductById } from '../../services/productService';
import { useFetch } from '../../hooks/useFetch';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useToast } from '../../hooks/useToast';

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const { showToast } = useToast();

  const { status, data: product, error, refetch } = useFetch(
    (signal) => fetchProductById(productId, { signal }),
    [productId]
  );

  useDocumentTitle(product ? product.name : 'Product');

  const isNotFound = status === 'error' && error?.toLowerCase().includes('no product found');

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/products' },
          { label: product ? product.name : 'Product' },
        ]}
      />

      {status === 'loading' && (
        <div className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-5 shadow-soft sm:flex-row">
          <Skeleton variant="rect" className="h-40 w-full sm:w-40" />
          <div className="flex flex-1 flex-col gap-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-7 w-2/3" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      )}

      {status === 'error' && isNotFound && (
        <EmptyState
          icon="🧸"
          title="We couldn't find that toy"
          description="It may have been removed from the catalog."
          action={
            <Link to="/products">
              <Button size="sm">Back to products</Button>
            </Link>
          }
        />
      )}

      {status === 'error' && !isNotFound && <ErrorState description={error} onRetry={refetch} />}

      {status === 'success' && product && (
        <Card className="flex flex-col gap-5">
          <Link to="/products" className="inline-flex w-fit items-center gap-1.5 text-[0.8125rem] font-medium text-text-secondary no-underline hover:text-rose-dark">
            <ArrowLeft size={14} />
            Back to products
          </Link>

          <div className="flex flex-col gap-8 sm:flex-row">
            <div className="flex h-40 w-full shrink-0 items-center justify-center rounded-2xl bg-muted text-7xl sm:w-40" aria-hidden="true">
              {product.emoji}
            </div>

            <div className="flex flex-1 flex-col gap-3">
              <div className="flex gap-2">
                <Badge variant={getStatus(product.status)?.badgeVariant || 'default'}>
                  {getStatus(product.status)?.label || product.status}
                </Badge>
                <Badge variant="default">{getCategory(product.category)?.label || product.category}</Badge>
              </div>

              <h1 className="text-[1.625rem] font-bold text-text">{product.name}</h1>
              <p className="text-[0.9375rem] leading-relaxed text-text-secondary">{product.description}</p>

              <div className="flex flex-wrap items-center gap-4">
                <span className="text-[1.375rem] font-bold text-text">{formatPrice(product.price, storeCurrency)}</span>
                <span className="text-sm font-semibold text-sand-dark">★ {product.rating.toFixed(1)} rating</span>
                <span className="text-[0.8125rem] text-text-muted">Ages {product.ageRange}</span>
              </div>

              {product.tags?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="default">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              <div className="mt-2">
                <Button
                  leftIcon={<Heart size={15} />}
                  onClick={() => showToast(`${product.name} added to your wishlist`, 'success')}
                >
                  Add to wishlist
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
