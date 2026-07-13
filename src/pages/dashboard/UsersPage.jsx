import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, Eye, RefreshCcw } from 'lucide-react';

import Card from '../../components/Card/Card';
import Badge from '../../components/Badge/Badge';
import Avatar from '../../components/Avatar/Avatar';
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

import { fetchAllUsers, createUser, updateUser, deleteUser } from '../../services/userService';
import { useCrudRecords } from '../../hooks/useCrudRecords';
import { useDebounce } from '../../hooks/useDebounce';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useToast } from '../../hooks/useToast';
import { useForm } from '../../hooks/useForm';
import { validateRecord } from '../../utils/validateRecord';
import { userValidationRules, roleOptions, userStatusOptions, getRole, getUserStatus } from '../../constants/users';
import { priorityOptions, getPriority } from '../../constants/priority';
import { formatRelativeTime } from '../../utils/formatRelativeTime';

const PAGE_SIZE = 8;
const ICON_BUTTON = 'inline-flex h-7 w-7 items-center justify-center rounded-lg border-none bg-transparent text-text-secondary no-underline transition-colors duration-150 hover:bg-muted hover:text-rose-dark';

function emptyUserValues() {
  return { name: '', email: '', role: 'staff', status: 'invited', priority: 'medium', bio: '' };
}

function userToFormValues(user) {
  return {
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
    priority: user.priority,
    bio: user.bio || '',
  };
}

/** UserForm — remounted via a changing `key` from the parent, so useForm's state always starts fresh. */
function UserForm({ initialValues, onCancel, onSubmit, isSaving, simulateFailure, onToggleSimulate }) {
  const { values, errors, touched, handleChange, handleBlur, validateAll } = useForm(initialValues, (vals) =>
    validateRecord(userValidationRules, vals)
  );

  function handleFormSubmit(event) {
    event.preventDefault();
    if (!validateAll()) return;
    onSubmit(values);
  }

  return (
    <form onSubmit={handleFormSubmit} className="flex flex-col gap-4" noValidate>
      <Input label="Full name" name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} error={touched.name ? errors.name : undefined} required />
      <Input label="Email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={touched.email ? errors.email : undefined} required />
      <div className="grid grid-cols-2 gap-4">
        <Select label="Role" name="role" value={values.role} onChange={handleChange} options={roleOptions} required />
        <Select label="Status" name="status" value={values.status} onChange={handleChange} options={userStatusOptions} required />
      </div>
      <Select label="Priority" name="priority" value={values.priority} onChange={handleChange} options={priorityOptions} required />
      <Input
        label="Bio"
        name="bio"
        value={values.bio}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.bio ? errors.bio : undefined}
        helperText="Shown on their profile — 160 characters max."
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
          Save teammate
        </Button>
      </div>
    </form>
  );
}

export default function UsersPage() {
  useDocumentTitle('Users');
  const { showToast } = useToast();

  const [savedFilters, setSavedFilters] = useLocalStorage('toy-chest-filters-users', { search: '', role: 'all' });
  const [viewMode, setViewMode] = useLocalStorage('toy-chest-view-users', 'card');
  const [page, setPage] = useState(1);

  const { items, status, error, filters, setFilters, addRecord, updateRecord, deleteRecord, refetch } = useCrudRecords({
    fetchAll: fetchAllUsers,
    create: createUser,
    update: updateUser,
    remove: deleteUser,
    initialFilters: savedFilters,
  });

  const debouncedSearch = useDebounce(filters.search || '', 300);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [userPendingDelete, setUserPendingDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  function updateFilters(patch) {
    const next = { ...filters, ...patch };
    setFilters(patch);
    setSavedFilters(next);
    setPage(1);
  }

  function clearFilters() {
    updateFilters({ search: '', role: 'all' });
  }

  const isFiltered = Boolean((filters.search || '').trim()) || filters.role !== 'all';

  const filteredUsers = useMemo(() => {
    let result = [...items];
    const query = debouncedSearch.trim().toLowerCase();
    if (query) {
      result = result.filter(
        (user) => user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query)
      );
    }
    if (filters.role && filters.role !== 'all') {
      result = result.filter((user) => user.role === filters.role);
    }
    result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [items, debouncedSearch, filters.role]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageUsers = filteredUsers.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openAddModal = useCallback(() => {
    setEditingUser(null);
    setSimulateFailure(false);
    setIsFormOpen(true);
  }, []);

  const openEditModal = useCallback((user) => {
    setEditingUser(user);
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
      if (editingUser) {
        await updateRecord(editingUser.id, values, { simulateError: simulateFailure });
      } else {
        await addRecord(values, { simulateError: simulateFailure });
      }
      setIsFormOpen(false);
    } catch {
      // Rolled back and toasted already — leave the modal open to retry.
    } finally {
      setIsSaving(false);
    }
  }

  async function confirmDelete() {
    if (!userPendingDelete) return;
    setIsDeleting(true);
    try {
      await deleteRecord(userPendingDelete.id);
    } finally {
      setIsDeleting(false);
      setUserPendingDelete(null);
    }
  }

  function stopRowLinkNavigation(event) {
    event.preventDefault();
    event.stopPropagation();
  }

  const renderRowActions = useCallback(
    (user) => (
      <>
        <Link to={`/dashboard/users/${user.id}`} className={ICON_BUTTON} aria-label="View teammate">
          <Eye size={14} />
        </Link>
        <button className={ICON_BUTTON} onClick={() => openEditModal(user)} aria-label="Edit teammate">
          <Pencil size={14} />
        </button>
        <button className={ICON_BUTTON} onClick={() => setUserPendingDelete(user)} aria-label="Delete teammate">
          <Trash2 size={14} />
        </button>
      </>
    ),
    [openEditModal]
  );

  const columns = useMemo(
    () => [
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'role', label: 'Role', render: (user) => <Badge variant={getRole(user.role)?.badgeVariant}>{getRole(user.role)?.label}</Badge> },
      {
        key: 'status',
        label: 'Status',
        render: (user) => <Badge variant={getUserStatus(user.status)?.badgeVariant}>{getUserStatus(user.status)?.label}</Badge>,
      },
      {
        key: 'priority',
        label: 'Priority',
        render: (user) => <Badge variant={getPriority(user.priority)?.badgeVariant}>{getPriority(user.priority)?.label}</Badge>,
      },
      { key: 'updatedAt', label: 'Updated', render: (user) => formatRelativeTime(user.updatedAt) },
    ],
    []
  );

  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Users' }]} />

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Team</h1>
          <p className="mt-1 text-[0.9375rem] text-text-secondary">Everyone with access to the Toy Chest dashboard.</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" size="sm" leftIcon={<RefreshCcw size={14} />} onClick={refetch}>
            Refresh
          </Button>
          <Button size="sm" leftIcon={<Plus size={14} />} onClick={openAddModal}>
            Add teammate
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Input
          placeholder="Search by name or email..."
          value={filters.search || ''}
          onChange={(event) => updateFilters({ search: event.target.value })}
          containerClassName="min-w-56 flex-1 basis-64"
          aria-label="Search team members"
        />
        <select
          value={filters.role || 'all'}
          onChange={(event) => updateFilters({ role: event.target.value })}
          className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-2 text-[0.8125rem] capitalize text-text focus:outline-none focus:border-rose focus:ring-[3px] focus:ring-rose/15"
          aria-label="Filter by role"
        >
          <option value="all">All roles</option>
          {roleOptions.map((option) => (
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
          title="No teammates yet"
          description="Add your first teammate to give them dashboard access."
          action={
            <Button size="sm" onClick={openAddModal}>
              Add teammate
            </Button>
          }
        />
      )}

      {status === 'success' && items.length > 0 && pageUsers.length === 0 && (
        <EmptyState variant="no-results" description="Try a different search or role filter." onClearFilters={isFiltered ? clearFilters : undefined} />
      )}

      {status === 'success' && pageUsers.length > 0 && viewMode === 'card' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pageUsers.map((user) => (
            <Link key={user.id} to={`/dashboard/users/${user.id}`} className="text-inherit no-underline">
              <Card
                variant="interactive"
                className="flex flex-col items-center gap-2.5 text-center"
              >
                <Avatar name={user.name} size="lg" />
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-semibold text-text">{user.name}</p>
                  <p className="break-all text-xs text-text-muted">{user.email}</p>
                </div>
                <div className="flex gap-1.5 capitalize">
                  <Badge variant={getRole(user.role)?.badgeVariant}>{getRole(user.role)?.label}</Badge>
                  <Badge variant={getUserStatus(user.status)?.badgeVariant}>{getUserStatus(user.status)?.label}</Badge>
                </div>
                <p className="text-xs text-text-muted">Updated {formatRelativeTime(user.updatedAt)}</p>
                <div className="flex gap-1">
                  <button
                    className={ICON_BUTTON}
                    onClick={(event) => {
                      stopRowLinkNavigation(event);
                      openEditModal(user);
                    }}
                    aria-label="Edit teammate"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    className={ICON_BUTTON}
                    onClick={(event) => {
                      stopRowLinkNavigation(event);
                      setUserPendingDelete(user);
                    }}
                    aria-label="Delete teammate"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {status === 'success' && pageUsers.length > 0 && viewMode === 'table' && (
        <RecordsTable columns={columns} records={pageUsers} actions={renderRowActions} />
      )}

      {status === 'success' && filteredUsers.length > 0 && (
        <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
      )}

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title={editingUser ? 'Edit teammate' : 'Add teammate'}>
        <UserForm
          key={editingUser ? `edit-${editingUser.id}` : 'add'}
          initialValues={editingUser ? userToFormValues(editingUser) : emptyUserValues()}
          onCancel={() => setIsFormOpen(false)}
          onSubmit={handleFormSubmit}
          isSaving={isSaving}
          simulateFailure={simulateFailure}
          onToggleSimulate={handleToggleSimulate}
        />
      </Modal>

      <ConfirmModal
        isOpen={Boolean(userPendingDelete)}
        onClose={() => setUserPendingDelete(null)}
        onConfirm={confirmDelete}
        isLoading={isDeleting}
        title="Delete teammate?"
        confirmLabel="Delete"
        description={
          userPendingDelete && (
            <>
              This will permanently remove <strong>{userPendingDelete.name}</strong> from the team.
            </>
          )
        }
      />
    </PageContainer>
  );
}
