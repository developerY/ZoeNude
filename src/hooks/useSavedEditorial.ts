import { useState, useEffect, useCallback } from 'react';

const SAVED_STORAGE_KEY = 'zoe_editorial_saved_v1';
const SYNC_EVENT = 'zoe-editorial-saved-change';

function readSavedIds(): string[] {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useSavedEditorial() {
  const [savedIds, setSavedIds] = useState<string[]>(readSavedIds);

  useEffect(() => {
    const handleSync = () => setSavedIds(readSavedIds());
    window.addEventListener(SYNC_EVENT, handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener(SYNC_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, []);

  const toggleSave = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      window.dispatchEvent(new Event(SYNC_EVENT));
      return next;
    });
  }, []);

  return { savedIds, toggleSave };
}
