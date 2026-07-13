import { useCallback, useState } from 'react';

/**
 * useToggle — a boolean piece of state plus a memoized toggle function.
 * Handy for modals, accordions, sidebars, or any on/off UI.
 *
 *   const [isOpen, toggleOpen, setIsOpen] = useToggle(false);
 */
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = useCallback(() => setValue((prev) => !prev), []);
  return [value, toggle, setValue];
}
