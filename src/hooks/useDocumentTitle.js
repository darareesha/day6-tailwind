import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title ? `${title} · Toy Chest` : 'Toy Chest';
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}
