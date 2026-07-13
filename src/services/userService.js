/* Since there's no real backend in this app. This file pretends to be one. 
It keeps your "users" in memory (backed by localStorage so it survives a page refresh) 

*/

import { request } from './apiClient';
import { loadCollection, saveCollection } from '../utils/storage';
import { users as seedUsers } from '../data/users';

const STORAGE_KEY = 'toychest:users';

let users = loadCollection(STORAGE_KEY, seedUsers);
let nextId = Math.max(...users.map((user) => user.id), 0) + 1;

function persist() {
  saveCollection(STORAGE_KEY, users);
}

/** fetchAllUsers — the unfiltered, unpaginated roster, used by the admin dashboard's useCrudRecords reducer. */
export async function fetchAllUsers({ signal } = {}) {
  return request(() => [...users], { signal });
}

export async function fetchUserById(id, { signal } = {}) {
  return request(
    () => {
      const user = users.find((item) => String(item.id) === String(id));
      if (!user) {
        throw new Error(`No user found with id "${id}".`);
      }
      return user;
    },
    { signal, delay: 400 }
  );
}

export async function createUser(user, { signal, simulateError = false } = {}) {
  return request(
    () => {
      const now = new Date().toISOString();
      const created = {
        status: 'invited',
        priority: 'medium',
        bio: '',
        ...user,
        id: nextId++,
        joinedAt: now.slice(0, 10),
        createdAt: now,
        updatedAt: now,
      };
      users = [created, ...users];
      persist();
      return created;
    },
    { signal, delay: 500, simulateError }
  );
}

export async function updateUser(id, patch, { signal, simulateError = false } = {}) {
  return request(
    () => {
      let updated;
      users = users.map((user) => {
        if (user.id !== id) return user;
        updated = { ...user, ...patch, updatedAt: new Date().toISOString() };
        return updated;
      });
      if (!updated) throw new Error(`No user found with id "${id}".`);
      persist();
      return updated;
    },
    { signal, delay: 400, simulateError }
  );
}

/** updateUserStatus — a thin convenience wrapper kept for UserDetailPage's quick suspend/reactivate action. */
export async function updateUserStatus(id, status, options = {}) {
  return updateUser(id, { status }, options);
}

export async function deleteUser(id, { signal, simulateError = false } = {}) {
  return request(
    () => {
      users = users.filter((user) => user.id !== id);
      persist();
      return true;
    },
    { signal, delay: 400, simulateError }
  );
}
