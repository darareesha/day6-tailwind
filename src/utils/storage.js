export function loadCollection(key, seedData) {
  if (typeof window === 'undefined') return seedData;
  try {
    const raw = window.localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : seedData;
  } catch {
    return seedData;
  }
}

export function saveCollection(key, data) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Storage full, disabled, or unavailable — the in-memory copy still
    // works for the rest of the session even if it can't persist.
  }
}
