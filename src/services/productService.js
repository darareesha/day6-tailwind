
import { request } from './apiClient';
import { loadCollection, saveCollection } from '../utils/storage';
import { products as seedProducts } from '../data/products';

const STORAGE_KEY = 'toychest:products';

let products = loadCollection(STORAGE_KEY, seedProducts);
let nextId = Math.max(...products.map((product) => product.id), 0) + 1;

function persist() {
  saveCollection(STORAGE_KEY, products);
}

function compareBy(sort) {
  switch (sort) {
    case 'name-desc':
      return (a, b) => b.name.localeCompare(a.name);
    case 'price-asc':
      return (a, b) => a.price - b.price;
    case 'price-desc':
      return (a, b) => b.price - a.price;
    case 'rating-desc':
      return (a, b) => b.rating - a.rating;
    case 'name-asc':
    default:
      return (a, b) => a.name.localeCompare(b.name);
  }
}

/**
 * fetchProducts — supports the exact URL search params the public Products
 * page reads: search, category, status, page, limit, sort. Returns
 * pagination metadata alongside the page of items.
 */
export async function fetchProducts({
  search = '',
  category = 'all',
  status = 'all',
  page = 1,
  limit = 12,
  sort = 'name-asc',
  signal,
  simulateError = false,
} = {}) {
  return request(
    () => {
      let result = [...products];

      const query = search.trim().toLowerCase();
      if (query) {
        result = result.filter(
          (product) =>
            product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query)
        );
      }

      if (category !== 'all') {
        result = result.filter((product) => product.category === category);
      }

      if (status !== 'all') {
        result = result.filter((product) => product.status === status);
      }

      result.sort(compareBy(sort));

      const total = result.length;
      const totalPages = Math.max(1, Math.ceil(total / limit));
      const safePage = Math.min(Math.max(1, page), totalPages);
      const start = (safePage - 1) * limit;

      return {
        items: result.slice(start, start + limit),
        total,
        page: safePage,
        limit,
        totalPages,
      };
    },
    { signal, simulateError }
  );
}

/** fetchAllProducts — the unfiltered, unpaginated list, used by the admin dashboard's useCrudRecords reducer. */
export async function fetchAllProducts({ signal } = {}) {
  return request(() => [...products], { signal });
}

export async function fetchProductById(id, { signal } = {}) {
  return request(
    () => {
      const product = products.find((item) => String(item.id) === String(id));
      if (!product) {
        throw new Error(`No product found with id "${id}".`);
      }
      return product;
    },
    { signal, delay: 400 }
  );
}

export async function createProduct(product, { signal, simulateError = false } = {}) {
  return request(
    () => {
      const now = new Date().toISOString();
      const created = {
        status: 'in-stock',
        priority: 'low',
        rating: 0,
        tags: [],
        emoji: '🧸',
        ...product,
        id: nextId++,
        price: Number(product.price),
        createdAt: now,
        updatedAt: now,
      };
      products = [created, ...products];
      persist();
      return created;
    },
    { signal, delay: 500, simulateError }
  );
}

export async function updateProduct(id, patch, { signal, simulateError = false } = {}) {
  return request(
    () => {
      let updated;
      products = products.map((product) => {
        if (product.id !== id) return product;
        updated = { ...product, ...patch, price: Number(patch.price ?? product.price), updatedAt: new Date().toISOString() };
        return updated;
      });
      if (!updated) throw new Error(`No product found with id "${id}".`);
      persist();
      return updated;
    },
    { signal, delay: 500, simulateError }
  );
}

export async function deleteProduct(id, { signal, simulateError = false } = {}) {
  return request(
    () => {
      products = products.filter((product) => product.id !== id);
      persist();
      return true;
    },
    { signal, delay: 400, simulateError }
  );
}
