import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ToastContext } from './ToastContext';
import Toast from './Toast';

/**
 * ToastProvider — wraps the whole app (see main.jsx). Holds an array of
 * active toasts in state and renders them fixed to the corner of the
 * screen, each animating in/out with framer-motion so a toast being
 * dismissed slides away instead of just vanishing.
 */
export default function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'info') => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => dismissToast(id), 3500);
    },
    [dismissToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <Toast type={toast.type} onClose={() => dismissToast(toast.id)}>
                {toast.message}
              </Toast>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
