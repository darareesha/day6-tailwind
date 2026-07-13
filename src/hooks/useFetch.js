import { useCallback, useEffect, useRef, useState } from 'react';

export function useFetch(fetcher, deps = []) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });

  // Kept in a ref so `refetch` and the effect always call the *latest*
  // fetcher without needing it listed as a dependency itself.
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const run = useCallback((signal) => {
    setState({ status: 'loading', data: null, error: null });

    fetcherRef
      .current(signal)
      .then((data) => {
        if (signal.aborted) return;
        setState({ status: 'success', data, error: null });
      })
      .catch((err) => {
        if (err.name === 'AbortError') return; // stale request — ignore, don't show an error
        setState({ status: 'error', data: null, error: err.message || 'Something went wrong.' });
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    run(controller.signal);
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const refetch = useCallback(() => {
    const controller = new AbortController();
    run(controller.signal);
    return () => controller.abort();
  }, [run]);

  return { ...state, refetch };
}
