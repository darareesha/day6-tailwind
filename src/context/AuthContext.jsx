import { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { login as loginRequest } from '../services/authService';

const AuthContext = createContext(null);
const STORAGE_KEY = 'toy-chest-auth-user';

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage(STORAGE_KEY, null);

  const login = useCallback(
    async (email, password) => {
      const account = await loginRequest({ email, password }); // throws on bad credentials
      setUser(account);
      return account;
    },
    [setUser]
  );

  const logout = useCallback(() => {
    setUser(null);
  }, [setUser]);

  const updateProfile = useCallback(
    (patch) => {
      setUser((prev) => (prev ? { ...prev, ...patch } : prev));
    },
    [setUser]
  );

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an <AuthProvider>');
  }
  return context;
}
