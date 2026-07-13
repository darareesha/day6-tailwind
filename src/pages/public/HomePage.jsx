import { Link } from 'react-router-dom';
import { Truck, RotateCcw, Heart, ArrowRight } from 'lucide-react';

import Card from '../../components/Card/Card';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import ErrorState from '../../components/ErrorState/ErrorState';
import CardGridSkeleton from '../../components/Skeleton/CardGridSkeleton';
import NewsletterSignup from '../../components/NewsletterSignup/NewsletterSignup';
import { categories, storeCurrency } from '../../constants/catalog';
import { fetchProducts } from '../../services/productService';
import { formatPrice } from '../../utils/currency';
import { useFetch } from '../../hooks/useFetch';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const FEATURES = [
  { icon: Truck, title: 'Free shipping', description: 'On every order over Rs. 5000, no code needed.' },
  { icon: RotateCcw, title: '30-day returns', description: "Didn't stick the landing? Send it back, easy." },
  { icon: Heart, title: 'Loved by families', description: 'Rated 4.6+ average across our whole catalog.' },
];

export default function HomePage() {
  useDocumentTitle('Home');

  const { status, data, error, refetch } = useFetch(
    (signal) => fetchProducts({ sort: 'rating-desc', limit: 4, signal }),
    []
  );

  return (
    <div className="flex flex-col gap-14">
      <section className="flex flex-col-reverse items-center justify-between gap-8 py-8 sm:flex-row">
        <div>
          <p className="mb-2 text-[0.8125rem] font-semibold uppercase tracking-wide text-rose-dark">Toy Chest</p>
          <h1 className="max-w-md text-4xl font-extrabold leading-tight text-text">Toys worth digging for.</h1>
          <p className="mt-4 max-w-md text-base text-text-secondary">
            A small, carefully stocked toy shop — building blocks, board games, plush friends, and everything in
            between.
          </p>
          <div className="mt-7 flex gap-3">
            <Link to="/products">
              <Button size="lg">Shop all toys</Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline">
                Our story
              </Button>
            </Link>
          </div>
        </div>
        <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-2xl bg-muted text-6xl sm:h-48 sm:w-48 sm:text-8xl">
          🧸
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[1.375rem] font-bold text-text">Shop by category</h2>
        </div>
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.value} to={`/products?category=${category.value}`} className="text-inherit no-underline">
              <Card variant="interactive" className="flex flex-col items-center gap-2 py-5 text-center">
                <span className="text-3xl" aria-hidden="true">
                  {category.emoji}
                </span>
                <span className="text-[0.8125rem] font-semibold text-text">{category.label}</span>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[1.375rem] font-bold text-text">Top-rated picks</h2>
          <Link to="/products?sort=rating-desc" className="inline-flex items-center gap-1 text-sm font-medium text-rose-dark no-underline hover:underline">
            See all <ArrowRight size={14} />
          </Link>
        </div>

        {status === 'loading' && <CardGridSkeleton count={4} />}

        {status === 'error' && <ErrorState description={error} onRetry={refetch} />}

        {status === 'success' && (
          <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4">
            {data.items.map((product) => (
              <Link key={product.id} to={`/products/${product.id}`} className="text-inherit no-underline">
                <Card variant="interactive" className="flex flex-col gap-2">
                  <span className="text-3xl" aria-hidden="true">
                    {product.emoji}
                  </span>
                  <span className="text-sm font-semibold text-text">{product.name}</span>
                  <span className="flex items-center justify-between">
                    <Badge variant="default">★ {product.rating.toFixed(1)}</Badge>
                    <span className="text-[0.8125rem] font-semibold text-text-secondary">
                      {formatPrice(product.price, storeCurrency)}
                    </span>
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>

      <NewsletterSignup />

      <section className="grid grid-cols-1 gap-4 pb-4 md:grid-cols-3">
        {FEATURES.map((feature) => (
          <Card key={feature.title} className="flex flex-col gap-1.5">
            <feature.icon size={20} className="text-rose-dark" />
            <p className="text-[0.9375rem] font-semibold text-text">{feature.title}</p>
            <p className="text-[0.8125rem] text-text-secondary">{feature.description}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}