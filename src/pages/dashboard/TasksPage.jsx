import { useCallback, useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, RefreshCcw } from 'lucide-react';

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
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import Pagination from '../../components/Pagination/Pagination';
import PageContainer from '../../components/PageContainer/PageContainer';
import CardGridSkeleton from '../../components/Skeleton/CardGridSkeleton';
import TableSkeleton from '../../components/Skeleton/TableSkeleton';

import { fetchAllTasks, createTask, updateTask, deleteTask } from '../../services/taskService';
import { fetchAllUsers } from '../../services/userService';
import { useCrudRecords } from '../../hooks/useCrudRecords';
import { useFetch } from '../../hooks/useFetch';
import { useForm } from '../../hooks/useForm';
import { useDebounce } from '../../hooks/useDebounce';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useToast } from '../../hooks/useToast';
import { validateRecord } from '../../utils/validateRecord';
import { getTaskValidationRules, taskStatusOptions, getTaskStatus } from '../../constants/tasks';
import { priorityOptions, getPriority } from '../../constants/priority';
import { formatRelativeTime } from '../../utils/formatRelativeTime';

const PAGE_SIZE = 8;
const ICON_BUTTON = 'inline-flex h-7 w-7 items-center justify-center rounded-lg border-none bg-transparent text-text-secondary transition-colors duration-150 hover:bg-muted hover:text-rose-dark';

function emptyTaskValues() {
  return { title: '', description: '', assigneeId: '', status: 'todo', priority: 'medium', dueDate: '' };
}

function taskToFormValues(task) {
  return {
    title: task.title,
    description: task.description || '',
    assigneeId: String(task.assigneeId ?? ''),
    status: task.status,
    priority: task.priority,
    dueDate: task.dueDate,
  };
}

/**
 * TaskForm — a small inner component so it can be remounted (via a
 * changing `key` from the parent) whenever the modal switches between
 * "add" and "edit a different task".
 */
function TaskForm({ initialValues, assigneeOptions, onCancel, onSubmit, isSaving, simulateFailure, onToggleSimulate }) {
  const rules = getTaskValidationRules(assigneeOptions);
  const { values, errors, touched, handleChange, handleBlur, validateAll } = useForm(initialValues, (vals) =>
    validateRecord(rules, vals)
  );

  function handleFormSubmit(event) {
    event.preventDefault();
    if (!validateAll()) return;
    onSubmit(values);
  }

  return (
    <form onSubmit={handleFormSubmit} className="flex flex-col gap-4" noValidate>
      <Input label="Title" name="title" value={values.title} onChange={handleChange} onBlur={handleBlur} error={touched.title ? errors.title : undefined} required />
      <Input label="Description" name="description" value={values.description} onChange={handleChange} onBlur={handleBlur} error={touched.description ? errors.description : undefined} />
      <Select
        label="Assignee"
        name="assigneeId"
        value={values.assigneeId}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.assigneeId ? errors.assigneeId : undefined}
        options={assigneeOptions}
        placeholder="Choose a teammate"
        required
      />
      <div className="grid grid-cols-2 gap-4">
        <Select label="Status" name="status" value={values.status} onChange={handleChange} options={taskStatusOptions} required />
        <Select label="Priority" name="priority" value={values.priority} onChange={handleChange} options={priorityOptions} required />
      </div>
      <Input label="Due date" name="dueDate" type="date" value={values.dueDate} onChange={handleChange} onBlur={handleBlur} error={touched.dueDate ? errors.dueDate : undefined} required />

      <label className="flex items-center gap-2 border-t border-dashed border-border pt-3 text-[0.8125rem] text-text-secondary">
        <input type="checkbox" checked={simulateFailure} onChange={onToggleSimulate} className="h-4 w-4 accent-rose" />
        Simulate a failed save (demo the rollback)
      </label>

      <div className="mt-1 flex justify-end gap-2">
        <Button type="button" variant="ghost" size="sm" onClick={onCancel} disabled={isSaving}>
          Cancel
        </Button>
        <Button type="submit" size="sm" loading={isSaving}>
          Save task
        </Button>
      </div>
    </form>
  );
}

export default function TasksPage() {
  useDocumentTitle('Tasks');
  const { showToast } = useToast();

  const [savedFilters, setSavedFilters] = useLocalStorage('toy-chest-filters-tasks', {
    search: '',
    status: 'all',
    priority: 'all',
  });
  const [viewMode, setViewMode] = useLocalStorage('toy-chest-view-tasks', 'card');
  const [page, setPage] = useState(1);

  const { data: users } = useFetch((signal) => fetchAllUsers({ signal }), []);
  const assigneeOptions = useMemo(
    () => (users || []).map((user) => ({ value: String(user.id), label: user.name })),
    [users]
  );
  const userNameById = useMemo(() => {
    const map = {};
    (users || []).forEach((user) => {
      map[user.id] = user.name;
    });
    return map;
  }, [users]);

  const { items, status, error, filters, setFilters, addRecord, updateRecord, deleteRecord, refetch } = useCrudRecords({
    fetchAll: fetchAllTasks,
    create: createTask,
    update: updateTask,
    remove: deleteTask,
    initialFilters: savedFilters,
  });

  const debouncedSearch = useDebounce(filters.search || '', 300);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [taskPendingDelete, setTaskPendingDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  function updateFilters(patch) {
    const next = { ...filters, ...patch };
    setFilters(patch);
    setSavedFilters(next);
    setPage(1);
  }

  function clearFilters() {
    updateFilters({ search: '', status: 'all', priority: 'all' });
  }

  const isFiltered = Boolean((filters.search || '').trim()) || filters.status !== 'all' || filters.priority !== 'all';

  const filteredTasks = useMemo(() => {
    let result = [...items];
    const query = debouncedSearch.trim().toLowerCase();
    if (query) {
      result = result.filter((task) => task.title.toLowerCase().includes(query));
    }
    if (filters.status && filters.status !== 'all') {
      result = result.filter((task) => task.status === filters.status);
    }
    if (filters.priority && filters.priority !== 'all') {
      result = result.filter((task) => task.priority === filters.priority);
    }
    result.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    return result;
  }, [items, debouncedSearch, filters.status, filters.priority]);

  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageTasks = filteredTasks.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openAddModal = useCallback(() => {
    setEditingTask(null);
    setSimulateFailure(false);
    setIsFormOpen(true);
  }, []);

  const openEditModal = useCallback((task) => {
    setEditingTask(task);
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
      if (editingTask) {
        await updateRecord(editingTask.id, values, { simulateError: simulateFailure });
      } else {
        await addRecord(values, { simulateError: simulateFailure });
      }
      setIsFormOpen(false);
    } catch {
      // useCrudRecords already rolled back state and toasted the error —
      // keep the modal open so the person can just hit Save again.
    } finally {
      setIsSaving(false);
    }
  }

  async function confirmDelete() {
    if (!taskPendingDelete) return;
    setIsDeleting(true);
    try {
      await deleteRecord(taskPendingDelete.id);
    } finally {
      setIsDeleting(false);
      setTaskPendingDelete(null);
    }
  }

  const renderRowActions = useCallback(
    (task) => (
      <>
        <button className={ICON_BUTTON} onClick={() => openEditModal(task)} aria-label="Edit task">
          <Pencil size={14} />
        </button>
        <button className={ICON_BUTTON} onClick={() => setTaskPendingDelete(task)} aria-label="Delete task">
          <Trash2 size={14} />
        </button>
      </>
    ),
    [openEditModal]
  );

  const columns = useMemo(
    () => [
      { key: 'title', label: 'Title' },
      { key: 'assignee', label: 'Assignee', render: (task) => userNameById[task.assigneeId] || '—' },
      {
        key: 'status',
        label: 'Status',
        render: (task) => <Badge variant={getTaskStatus(task.status)?.badgeVariant}>{getTaskStatus(task.status)?.label}</Badge>,
      },
      {
        key: 'priority',
        label: 'Priority',
        render: (task) => <Badge variant={getPriority(task.priority)?.badgeVariant}>{getPriority(task.priority)?.label}</Badge>,
      },
      { key: 'dueDate', label: 'Due' },
      { key: 'updatedAt', label: 'Updated', render: (task) => formatRelativeTime(task.updatedAt) },
    ],
    [userNameById]
  );

  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Tasks' }]} />

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Tasks</h1>
          <p className="mt-1 text-[0.9375rem] text-text-secondary">Internal to-dos for running the shop.</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" size="sm" leftIcon={<RefreshCcw size={14} />} onClick={refetch}>
            Refresh
          </Button>
          <Button size="sm" leftIcon={<Plus size={14} />} onClick={openAddModal}>
            Add task
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Input
          placeholder="Search tasks..."
          value={filters.search || ''}
          onChange={(event) => updateFilters({ search: event.target.value })}
          containerClassName="min-w-48 flex-1 basis-56"
          aria-label="Search tasks"
        />
        <select
          value={filters.status || 'all'}
          onChange={(event) => updateFilters({ status: event.target.value })}
          className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-2 text-[0.8125rem] text-text focus:outline-none focus:border-rose focus:ring-[3px] focus:ring-rose/15"
          aria-label="Filter by status"
        >
          <option value="all">All statuses</option>
          {taskStatusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          value={filters.priority || 'all'}
          onChange={(event) => updateFilters({ priority: event.target.value })}
          className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-2 text-[0.8125rem] text-text focus:outline-none focus:border-rose focus:ring-[3px] focus:ring-rose/15"
          aria-label="Filter by priority"
        >
          <option value="all">All priorities</option>
          {priorityOptions.map((option) => (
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
          title="No tasks yet"
          description="Add your first task to start tracking shop to-dos."
          action={
            <Button size="sm" onClick={openAddModal}>
              Add task
            </Button>
          }
        />
      )}

      {status === 'success' && items.length > 0 && pageTasks.length === 0 && (
        <EmptyState variant="no-results" description="Try a different search, or clear your filters." onClearFilters={isFiltered ? clearFilters : undefined} />
      )}

      {status === 'success' && pageTasks.length > 0 && viewMode === 'card' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pageTasks.map((task) => (
            <Card key={task.id} title={task.title} description={userNameById[task.assigneeId] || 'Unassigned'}>
              {task.description && <p className="mb-2 text-sm text-text-secondary">{task.description}</p>}
              <div className="flex gap-1.5">
                <Badge variant={getTaskStatus(task.status)?.badgeVariant}>{getTaskStatus(task.status)?.label}</Badge>
                <Badge variant={getPriority(task.priority)?.badgeVariant}>{getPriority(task.priority)?.label}</Badge>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="text-xs text-text-muted">
                  Due {task.dueDate} · Updated {formatRelativeTime(task.updatedAt)}
                </span>
                <div className="flex shrink-0 gap-1">{renderRowActions(task)}</div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {status === 'success' && pageTasks.length > 0 && viewMode === 'table' && (
        <RecordsTable columns={columns} records={pageTasks} actions={renderRowActions} />
      )}

      {status === 'success' && filteredTasks.length > 0 && (
        <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
      )}

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title={editingTask ? 'Edit task' : 'Add task'}>
        <TaskForm
          key={editingTask ? `edit-${editingTask.id}` : 'add'}
          initialValues={editingTask ? taskToFormValues(editingTask) : emptyTaskValues()}
          assigneeOptions={assigneeOptions}
          onCancel={() => setIsFormOpen(false)}
          onSubmit={handleFormSubmit}
          isSaving={isSaving}
          simulateFailure={simulateFailure}
          onToggleSimulate={handleToggleSimulate}
        />
      </Modal>

      <ConfirmModal
        isOpen={Boolean(taskPendingDelete)}
        onClose={() => setTaskPendingDelete(null)}
        onConfirm={confirmDelete}
        isLoading={isDeleting}
        title="Delete task?"
        confirmLabel="Delete"
        description={
          taskPendingDelete && (
            <>
              This will permanently remove <strong>{taskPendingDelete.title}</strong>.
            </>
          )
        }
      />
    </PageContainer>
  );
}
