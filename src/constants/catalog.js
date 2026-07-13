// Single source of truth for the filter vocabulary used across the storefront
// and the admin dashboard — the Products page, Dashboard Products page, and
// any future page can all import from here instead of hardcoding strings.

import { priorityOptions } from './priority';

export const categories = [
  { value: 'action-figures', label: 'Action Figures', emoji: '🦸' },
  { value: 'building-blocks', label: 'Building Blocks', emoji: '🧱' },
  { value: 'board-games', label: 'Board Games', emoji: '🎲' },
  { value: 'plush-toys', label: 'Plush Toys', emoji: '🧸' },
  { value: 'puzzles', label: 'Puzzles', emoji: '🧩' },
  { value: 'outdoor-play', label: 'Outdoor Play', emoji: '🪁' },
  { value: 'educational', label: 'Educational', emoji: '🔬' },
  { value: 'arts-crafts', label: 'Arts & Crafts', emoji: '🎨' },
];

export const statusOptions = [
  { value: 'in-stock', label: 'In stock', badgeVariant: 'success' },
  { value: 'low-stock', label: 'Low stock', badgeVariant: 'warning' },
  { value: 'out-of-stock', label: 'Out of stock', badgeVariant: 'danger' },
  { value: 'preorder', label: 'Preorder', badgeVariant: 'info' },
];

export const sortOptions = [
  { value: 'name-asc', label: 'Name (A → Z)' },
  { value: 'name-desc', label: 'Name (Z → A)' },
  { value: 'price-asc', label: 'Price (low → high)' },
  { value: 'price-desc', label: 'Price (high → low)' },
  { value: 'rating-desc', label: 'Rating (high → low)' },
];

// The public storefront (Home, Products, Product Details) has no access to
// the dashboard's `settings.currency` — it lives under a different layout
// with no Outlet context — so it always displays this currency directly.
export const storeCurrency = 'PKR';

export const limitOptions = [6, 12, 24];

export function getCategory(value) {
  return categories.find((category) => category.value === value);
}

export function getStatus(value) {
  return statusOptions.find((status) => status.value === value);
}

/**
 * productValidationRules — consumed by utils/validateRecord.js. The same
 * declarative shape as userValidationRules/getTaskValidationRules, so one
 * generic validator covers all three entities.
 */
export const productValidationRules = [
  { name: 'name', label: 'Name', type: 'text', required: true, minLength: 2, maxLength: 60 },
  { name: 'description', label: 'Description', type: 'textarea', required: false, maxLength: 200 },
  { name: 'price', label: 'Price', type: 'number', required: true, min: 0.01, max: 1000 },
  { name: 'category', label: 'Category', type: 'select', required: true, options: categories },
  { name: 'status', label: 'Availability', type: 'select', required: true, options: statusOptions },
  { name: 'priority', label: 'Priority', type: 'select', required: true, options: priorityOptions },
];
