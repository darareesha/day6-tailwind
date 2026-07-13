
import { request } from './apiClient';
import { fetchAllProducts } from './productService';
import { fetchAllUsers } from './userService';
import { categories, getCategory } from '../constants/catalog';

function stableDelta(seed, current) {
  const swingPct = 4 + Math.abs(Math.sin(seed)) * 18; // a 4%–22% swing
  const isUp = Math.sin(seed * 2.3) >= 0;
  const deltaPct = isUp ? swingPct : -swingPct;
  const previous = current / (1 + deltaPct / 100);
  return { value: current, previous: Math.round(previous), deltaPct: Math.round(deltaPct * 10) / 10 };
}

function stableSeries(seed, points, base) {
  const series = [];
  for (let i = 0; i < points; i += 1) {
    const noise = Math.sin(seed + i * 1.7) * (base * 0.18);
    const drift = (i / points) * (base * 0.12);
    series.push(Math.max(0, Math.round(base * 0.85 + noise + drift)));
  }
  return series;
}

export async function fetchAnalyticsSummary({ signal } = {}) {
  const [products, users] = await Promise.all([fetchAllProducts({ signal }), fetchAllUsers({ signal })]);

  return request(
    () => {
      const totalProducts = products.length;
      const totalUsers = users.length;
      const lowStockCount = products.filter((p) => p.status === 'low-stock' || p.status === 'out-of-stock').length;
      const averageRating = products.length ? products.reduce((sum, p) => sum + p.rating, 0) / products.length : 0;
      const inventoryValue = products.reduce((sum, p) => sum + p.price, 0);

      const byCategory = categories
        .map((category) => ({
          ...category,
          count: products.filter((p) => p.category === category.value).length,
        }))
        .sort((a, b) => b.count - a.count);

      const topRated = [...products].sort((a, b) => b.rating - a.rating).slice(0, 5);

      const recentProducts = [...products]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

      // Deltas vs. a fabricated "previous period" — see stableDelta() above.
      const deltas = {
        totalProducts: stableDelta(totalProducts * 1.1, totalProducts),
        totalUsers: stableDelta(totalUsers * 2.2, totalUsers),
        averageRating: stableDelta(averageRating * 3.3, averageRating),
        lowStockCount: stableDelta(lowStockCount * 4.4 + 1, lowStockCount),
        inventoryValue: stableDelta(inventoryValue / 500, inventoryValue),
      };

      // A 14-point trend, loosely anchored to inventory value, for the
      // Overview page's line chart and each stat card's sparkline.
      const trend = stableSeries(inventoryValue / 1000, 14, Math.max(inventoryValue / 90, 20));

      return {
        totalProducts,
        totalUsers,
        lowStockCount,
        averageRating,
        inventoryValue,
        byCategory,
        topRated,
        recentProducts,
        deltas,
        trend,
      };
    },
    { signal, delay: 300 }
  );
}

export function categoryLabel(value) {
  return getCategory(value)?.label || value;
}
