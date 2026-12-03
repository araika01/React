const cache = new Map();

const CACHE_TTL = 5 * 60 * 1000;

const CACHE_PREFIX = "quiz-party-cache-v1:";

function storageKey(key) {
  return `${CACHE_PREFIX}${key}`;
}

function isUsable(entry) {
  if (!entry) return false;

  if (!navigator.onLine) {
    return true;
  }

  return (
    Date.now() - entry.timestamp < CACHE_TTL
  );
}

export function getCache(key) {
  const memoryEntry = cache.get(key);

  if (isUsable(memoryEntry)) {
    return memoryEntry.data;
  }

  try {
    const stored = localStorage.getItem(
      storageKey(key)
    );

    if (!stored) return null;

    const entry = JSON.parse(stored);

    if (!isUsable(entry)) {
      return null;
    }

    cache.set(key, entry);

    return entry.data;
  } catch {
    return null;
  }
}

export function setCache(key, data) {
  const entry = {
    data,
    timestamp: Date.now(),
  };

  cache.set(key, entry);

  try {
    localStorage.setItem(
      storageKey(key),
      JSON.stringify(entry)
    );
  } catch {
    // Memory cache remains available.
  }
}

export function clearCache() {
  cache.clear();

  try {
    const keys = Object.keys(localStorage);

    keys.forEach((key) => {
      if (key.startsWith(CACHE_PREFIX)) {
        localStorage.removeItem(key);
      }
    });
  } catch {
    // Storage may be unavailable.
  }
}