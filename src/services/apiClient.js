
const DEFAULT_DELAY = 500;

/** Thrown by every service function so callers can rely on `.message` and `.status`. */
export class ApiError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }

    const timer = setTimeout(resolve, ms);

    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(new DOMException('Aborted', 'AbortError'));
      },
      { once: true }
    );
  });
}

/**
 * request — every service call is wrapped in this.
 *
 *   request(() => { ...compute and return data, or throw... }, { signal, delay, simulateError })
 *
 * - Waits `delay` ms (so the UI has something real to show a Loader for),
 *   aborting early and cleanly if `signal` fires (see useFetch's cleanup).
 * - Runs `executor` and normalizes any thrown error into an ApiError, so
 *   every page can show `error.message` without caring which service threw it.
 */
export async function request(executor, { signal, delay = DEFAULT_DELAY, simulateError = false, errorMessage } = {}) {
  await wait(delay, signal);

  if (simulateError) {
    throw new ApiError(errorMessage || 'The server took too long to respond. Please try again.');
  }

  try {
    return executor();
  } catch (err) {
    if (err instanceof ApiError) throw err;
    throw new ApiError(err.message || 'Something unexpected went wrong.');
  }
}
