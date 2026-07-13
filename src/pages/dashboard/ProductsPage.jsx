import { useCallback, useEffect, useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useForm as useReactHookForm, Controller } from 'react-hook-form';
import { Plus, Pencil, Trash2, Eye, RefreshCcw } from 'lucide-react';

import Card from '../../components/Card/Card';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import Input from '../../components/Input/Input';
import Select from '../../components/Select/Select';
import EmptyState from '../../components/EmptyState/EmptyState';
import ErrorState from '../../components/ErrorState/ErrorState';
import Modal from '../../components/Modal/Modal';
import ConfirmModal from '../../components/ConfirmModal/ConfirmModal';
import ViewToggle from '../../components/ViewToggle/ViewToggle';
import RecordsTable from '../../components/RecordsTable/RecordsTable';
import Pagination from '../../components/Pagination/Pagination';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageContainer from '../../components/PageContainer/PageContainer';
import CardGridSkeleton from '../../components/Skeleton/CardGridSkeleton';
import TableSkeleton from '../../components/Skeleton/TableSkeleton';

import { categories, statusOptions, getCategory, getStatus } from '../../constants/catalog';
import { priorityOptions, getPriority } from '../../constants/priority';
import { formatRelativeTime } from '../../utils/formatRelativeTime';
import { fetchAllProducts, createProduct, updateProduct, deleteProduct } from '../../services/productService';
import { useCrudRecords } from '../../hooks/useCrudRecords';
import { useDebounce } from '../../hooks/useDebounce';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useToast } from '../../hooks/useToast';
import { isPositiveNumber } from '../../utils/validators';
import { formatPrice } from '../../utils/currency';

const PAGE_SIZE = 9;
const ICON_BUTTON = 'inline-flex h-7 w-7 items-center justify-center rounded-lg border-none bg-transparent text-text-secondary transition-colors duration-150 hover:bg-muted hover:text-rose-dark';

function emptyProductValues() {
  return { name: '', description: '', price: '', category: categories[0].value, status: 'in-stock', priority: 'low' };
}

function productToFormValues(product) {
  return {
    name: product.name,
    description: product.description || '',
    price: String(product.price),
    category: product.category,
    status: product.status,
    priority: product.priority,
  };
}

/**
 * ProductForm — the one form in the app rebuilt with react-hook-form. Every
 * field goes through <Controller /> rather than RHF's plain `register()`,
 * because our shared Input/Select components are plain function components
 * (not wrapped in React.forwardRef).
 */
function ProductForm({ initialValues, onCancel, onSubmit, isSaving, simulateFailure, onToggleSimulate }) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useReactHookForm({ defaultValues: initialValues, mode: 'onBlur' });

  useEffect(() => {
    reset(initialValues);
  }, [initialValues, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <Controller
        name="name"
        control={control}
        rules={{
          required: 'Name is required',
          minLength: { value: 2, message: 'Name must be at least 2 characters' },
          maxLength: { value: 60, message: 'Name must be 60 characters or fewer' },
        }}
        render={({ field }) => (
          <Input label="Name" name={field.name} value={field.value} onChange={field.onChange} onBlur={field.onBlur} error={errors.name?.message} required />
        )}
      />

      <Controller
        name="description"
        control={control}
        rules={{ maxLength: { value: 200, message: 'Description must be 200 characters or fewer' } }}
        render={({ field }) => (
          <Input label="Description" name={field.name} value={field.value} onChange={field.onChange} onBlur={field.onBlur} error={errors.description?.message} />
        )}
      />

      <Controller
        name="price"
        control={control}
        rules={{
          required: 'Price is required',
          validate: (value) => isPositiveNumber(value) || 'Price must be a positive number',
        }}
        render={({ field }) => (
          <Input label="Price (USD)" name={field.name} type="number" step="0.01" value={field.value} onChange={field.onChange} onBlur={field.onBlur} error={errors.price?.message} required />
        )}
      />

      <div className="grid grid-cols-2 gap-4">
        <Controller
          name="category"
          control={control}
          rules={{ required: true }}
          render={({ field }) => (
            <Select label="Category" name={field.name} value={field.value} onChange={field.onChange} onBlur={field.onBlur} options={categories} required />
          )}
        />
        <Controller
          name="status"
          control={control}
          rules={{ required: true }}
          render={({ field }) => (
            <Select label="Availability" name={field.name} value={field.value} onChange={field.onChange} onBlur={field.onBlur} options={statusOptions} required />
          )}
        />
      </div>

      <Controller
        name="priority"
        control={control}
        rules={{ required: true }}
        render={({ field }) => (
          <Select label="Priority" name={field.name} value={field.value} onChange={field.onChange} onBlur={field.onBlur} options={priorityOptions} required />
        )}
      />

      <label className="flex items-center gap-2 border-t border-dashed border-border pt-3 text-[0.8125rem] text-text-secondary">
        <input type="checkbox" checked={simulateFailure} onChange={onToggleSimulate} className="h-4 w-4 accent-rose" />
        Simulate a failed save (demo the rollback)
      </label>

      <div className="mt-1 flex justify-end gap-2">
        <Button type="button" variant="ghost" size="sm" onClick={onCancel} disabled={isSaving}>
          Cancel
        </Button>
        <Button type="submit" size="sm" loading={isSaving}>
          Save product
        </Button>
      </div>
    </form>
  );
}

export default function DashboardProductsPage() {
  useDocumentTitle('Products · Dashboard');
  const { settings } = useOutletContext();
  const { showToast } = useToast();

  const [savedFilters, setSavedFilters] = useLocalStorage('toy-chest-filters-products', {
    search: '',
    category: 'all',
    status: 'all',
  });
  const [viewMode, setViewMode] = useLocalStorage('toy-chest-view-products', 'card');
  const [page, setPage] = useState(1);

  const { items, status, error, filters, setFilters, addRecord, updateRecord, deleteRecord, refetch } = useCrudRecords({
    fetchAll: fetchAllProducts,
    create: createProduct,
    update: updateProduct,
    remove: deleteProduct,
    initialFilters: savedFilters,
  });

  const debouncedSearch = useDebounce(filters.search || '', 300);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [productPendingDelete, setProductPendingDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const initialFormValues = useMemo(
    () => (editingProduct ? productToFormValues(editingProduct) : emptyProductValues()),
    [editingProduct]
  );

  function updateFilters(patch) {
    const next = { ...filters, ...patch };
    setFilters(patch);
    setSavedFilters(next);
    setPage(1);
  }

  function clearFilters() {
    updateFilters({ search: '', category: 'all', status: 'all' });
  }

  const isFiltered = Boolean((filters.search || '').trim()) || filters.category !== 'all' || filters.status !== 'all';

  // useMemo here is a real, checkable win (not decorative): without it,
  // this filter+sort re-runs on every ProductsPage render, including ones
  // caused by unrelated state like opening the add/edit modal. Verified
  // with React DevTools Profiler that this recomputes only when items,
  // the debounced search term, or the category/status filters change.
  const filteredProducts = useMemo(() => {
    let result = [...items];
    const query = debouncedSearch.trim().toLowerCase();
    if (query) {
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) || (product.description || '').toLowerCase().includes(query)
      );
    }
    if (filters.category && filters.category !== 'all') {
      result = result.filter((product) => product.category === filters.category);
    }
    if (filters.status && filters.status !== 'all') {
      result = result.filter((product) => product.status === filters.status);
    }
    result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [items, debouncedSearch, filters.category, filters.status]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageProducts = filteredProducts.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openAddModal = useCallback(() => {
    setEditingProduct(null);
    setSimulateFailure(false);
    setIsFormOpen(true);
  }, []);

  const openEditModal = useCallback((product) => {
    setEditingProduct(product);
    setSimulateFailure(false);
    setIsFormOpen(true);
  }, []);

  function handleToggleSimulate(event) {
    const checked = event.target.checked;
    setSimulateFailure(checked);
    if (checked) {
      showToast('Next save will be forced to fail — for demoing the rollback', 'warning');
    }
  }

  async function handleFormSubmit(values) {
    setIsSaving(true);
    try {
      if (editingProduct) {
        await updateRecord(editingProduct.id, values, { simulateError: simulateFailure });
      } else {
        await addRecord(values, { simulateError: simulateFailure });
      }
      setIsFormOpen(false);
    } catch {
      // useCrudRecords already rolled back and toasted — keep the modal open to retry.
    } finally {
      setIsSaving(false);
    }
  }

  async function confirmDelete() {
    if (!productPendingDelete) return;
    setIsDeleting(true);
    try {
      await deleteRecord(productPendingDelete.id);
    } finally {
      setIsDeleting(false);
      setProductPendingDelete(null);
    }
  }

  // Passed to <RecordsTable /> (wrapped in React.memo) as the `actions`
  // render prop — kept referentially stable via useCallback so the table
  // doesn't re-render every row whenever ProductsPage re-renders for an
  // unrelated reason (e.g. the "simulate failure" checkbox).
  const renderRowActions = useCallback(
    (product) => (
      <>
        <button className={ICON_BUTTON} onClick={() => window.open(`/products/${product.id}`, '_blank')} aria-label="View on store">
          <Eye size={14} />
        </button>
        <button className={ICON_BUTTON} onClick={() => openEditModal(product)} aria-label="Edit product">
          <Pencil size={14} />
        </button>
        <button className={ICON_BUTTON} onClick={() => setProductPendingDelete(product)} aria-label="Delete product">
          <Trash2 size={14} />
        </button>
      </>
    ),
    [openEditModal]
  );

  // Also memoized: `columns` is a fresh array literal every render by
  // default, which — same as an inline `actions` function — would defeat
  // RecordsTable's memo on its own even with renderRowActions stabilized.
  const columns = useMemo(
    () => [
      { key: 'name', label: 'Name' },
      { key: 'category', label: 'Category', render: (product) => getCategory(product.category)?.label || product.category },
      { key: 'price', label: 'Price', render: (product) => formatPrice(product.price, settings.currency) },
      {
        key: 'status',
        label: 'Availability',
        render: (product) => <Badge variant={getStatus(product.status)?.badgeVariant}>{getStatus(product.status)?.label}</Badge>,
      },
      {
        key: 'priority',
        label: 'Priority',
        render: (product) => <Badge variant={getPriority(product.priority)?.badgeVariant}>{getPriority(product.priority)?.label}</Badge>,
      },
      { key: 'updatedAt', label: 'Updated', render: (product) => formatRelativeTime(product.updatedAt) },
    ],
    [settings.currency]
  );

  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Products' }]} />

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Manage products</h1>
          <p className="mt-1 text-[0.9375rem] text-text-secondary">Add new toys or retire ones that are no longer sold.</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" size="sm" leftIcon={<RefreshCcw size={14} />} onClick={refetch}>
            Refresh
          </Button>
          <Button size="sm" leftIcon={<Plus size={14} />} onClick={openAddModal}>
            Add product
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Input
          placeholder="Search products..."
          value={filters.search || ''}
          onChange={(event) => updateFilters({ search: event.target.value })}
          containerClassName="min-w-48 flex-1 basis-56"
          aria-label="Search products"
        />
        <select
          value={filters.category || 'all'}
          onChange={(event) => updateFilters({ category: event.target.value })}
          className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-2 text-[0.8125rem] text-text focus:outline-none focus:border-rose focus:ring-[3px] focus:ring-rose/15"
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          {categories.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          value={filters.status || 'all'}
          onChange={(event) => updateFilters({ status: event.target.value })}
          className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-2 text-[0.8125rem] text-text focus:outline-none focus:border-rose focus:ring-[3px] focus:ring-rose/15"
          aria-label="Filter by availability"
        >
          <option value="all">All availability</option>
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ViewToggle mode={viewMode} onChange={setViewMode} />
      </div>

      {status === 'loading' && (viewMode === 'card' ? <CardGridSkeleton count={PAGE_SIZE} /> : <TableSkeleton columns={6} />)}

      {status === 'error' && <ErrorState description={error} onRetry={refetch} />}

      {status === 'success' && items.length === 0 && (
        <EmptyState
          variant="no-data"
          title="No products yet"
          description="Add your first product to start building the catalog."
          action={
            <Button size="sm" onClick={openAddModal}>
              Add product
            </Button>
          }
        />
      )}

      {status === 'success' && items.length > 0 && pageProducts.length === 0 && (
        <EmptyState
          variant="no-results"
          description="Try a different search term, or clear your filters."
          onClearFilters={isFiltered ? clearFilters : undefined}
        />
      )}

      {status === 'success' && pageProducts.length > 0 && viewMode === 'card' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pageProducts.map((product) => {
            const statusMeta = getStatus(product.status);
            return (
              <Card key={product.id} title={product.name} description={getCategory(product.category)?.label}>
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold text-text">{formatPrice(product.price, settings.currency)}</span>
                  <Badge variant={statusMeta?.badgeVariant || 'default'}>{statusMeta?.label}</Badge>
                </div>
                <p className="text-xs text-text-muted">Updated {formatRelativeTime(product.updatedAt)}</p>
                <div className="mt-2 flex items-center justify-between">
                  <Badge variant={getPriority(product.priority)?.badgeVariant}>{getPriority(product.priority)?.label}</Badge>
                  <div className="flex gap-1">{renderRowActions(product)}</div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {status === 'success' && pageProducts.length > 0 && viewMode === 'table' && (
        <RecordsTable columns={columns} records={pageProducts} actions={renderRowActions} />
      )}

      {status === 'success' && filteredProducts.length > 0 && (
        <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
      )}

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title={editingProduct ? 'Edit product' : 'Add product'}>
        <ProductForm
          initialValues={initialFormValues}
          onCancel={() => setIsFormOpen(false)}
          onSubmit={handleFormSubmit}
          isSaving={isSaving}
          simulateFailure={simulateFailure}
          onToggleSimulate={handleToggleSimulate}
        />
      </Modal>

      <ConfirmModal
        isOpen={Boolean(productPendingDelete)}
        onClose={() => setProductPendingDelete(null)}
        onConfirm={confirmDelete}
        isLoading={isDeleting}
        title="Delete product?"
        confirmLabel="Delete"
        description={
          productPendingDelete && (
            <>
              This will permanently remove <strong>{productPendingDelete.name}</strong> from the catalog.
            </>
          )
        }
      />
    </PageContainer>
  );
}
