// localStorage can be full or unavailable (private browsing, blocked storage):
// then progress is simply not saved.
export const saveToStorage = <T>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // not saved
  }
};

// Returns null when the key is missing, its value is not valid JSON or it does
// not have the expected shape.
export const getFromStorage = <T>(
  key: string,
  isValid: (data: unknown) => data is T
): T | null => {
  try {
    const stored = localStorage.getItem(key);
    if (stored === null) return null;
    const data: unknown = JSON.parse(stored);
    return isValid(data) ? data : null;
  } catch {
    return null;
  }
};

// Moves a value from an old key to a new one, unless the new key is already set.
export const renameStorageKey = (from: string, to: string): void => {
  try {
    const stored = localStorage.getItem(from);
    if (stored === null) return;
    if (localStorage.getItem(to) === null) localStorage.setItem(to, stored);
    localStorage.removeItem(from);
  } catch {
    // storage unavailable
  }
};
