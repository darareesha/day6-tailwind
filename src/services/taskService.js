
import { request } from './apiClient';
import { loadCollection, saveCollection } from '../utils/storage';
import { tasks as seedTasks } from '../data/tasks';

const STORAGE_KEY = 'toychest:tasks';

let tasks = loadCollection(STORAGE_KEY, seedTasks);
let nextId = Math.max(...tasks.map((task) => task.id), 0) + 1;

function persist() {
  saveCollection(STORAGE_KEY, tasks);
}

/** fetchAllTasks — the unfiltered, unpaginated task list, used by the admin dashboard's useCrudRecords reducer. */
export async function fetchAllTasks({ signal } = {}) {
  return request(() => [...tasks], { signal });
}

export async function createTask(task, { signal, simulateError = false } = {}) {
  return request(
    () => {
      const now = new Date().toISOString();
      const created = {
        status: 'todo',
        priority: 'medium',
        description: '',
        ...task,
        id: nextId++,
        assigneeId: Number(task.assigneeId),
        createdAt: now,
        updatedAt: now,
      };
      tasks = [created, ...tasks];
      persist();
      return created;
    },
    { signal, delay: 500, simulateError }
  );
}

export async function updateTask(id, patch, { signal, simulateError = false } = {}) {
  return request(
    () => {
      let updated;
      tasks = tasks.map((task) => {
        if (task.id !== id) return task;
        updated = {
          ...task,
          ...patch,
          assigneeId: patch.assigneeId !== undefined ? Number(patch.assigneeId) : task.assigneeId,
          updatedAt: new Date().toISOString(),
        };
        return updated;
      });
      if (!updated) throw new Error(`No task found with id "${id}".`);
      persist();
      return updated;
    },
    { signal, delay: 500, simulateError }
  );
}

export async function deleteTask(id, { signal, simulateError = false } = {}) {
  return request(
    () => {
      tasks = tasks.filter((task) => task.id !== id);
      persist();
      return true;
    },
    { signal, delay: 400, simulateError }
  );
}
