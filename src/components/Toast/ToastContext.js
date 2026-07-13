import { createContext } from 'react';

// Kept in its own file (rather than inside ToastProvider.jsx) so both the
// provider and the `useToast` hook can import it without a circular import.
export const ToastContext = createContext(null);
