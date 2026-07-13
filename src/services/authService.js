
import { request } from './apiClient';
import { fetchAllUsers } from './userService';

const DEMO_PASSWORD = 'toychest123';

export async function login({ email, password }) {
  const users = await fetchAllUsers();

  return request(
    () => {
      const normalizedEmail = String(email || '')
        .trim()
        .toLowerCase();

      if (normalizedEmail === 'fail@example.com') {
        throw new Error('Incorrect email or password.');
      }

      const account = users.find((user) => user.email.toLowerCase() === normalizedEmail);

      if (!account || password !== DEMO_PASSWORD) {
        throw new Error('Incorrect email or password.');
      }

      if (account.status === 'suspended') {
        throw new Error('This account has been suspended. Contact an admin.');
      }

      const { createdAt, updatedAt, ...safeAccount } = account;
      return safeAccount;
    },
    { delay: 700 }
  );
}
