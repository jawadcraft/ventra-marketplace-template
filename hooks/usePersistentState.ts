/* eslint-disable react-hooks/set-state-in-effect -- intentional hydration-safe pattern: browser state is read after mount */
"use client";

import { useCallback, useEffect, useState } from "react";

export function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored) setValue(JSON.parse(stored) as T);
    } catch {
      // Ignore malformed storage and keep the initial value.
    }
    setReady(true);
  }, [key]);

  const update = useCallback(
    (next: T) => {
      setValue(next);
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Storage may be full or blocked; the UI still works for this session.
      }
    },
    [key],
  );

  return [value, update, ready] as const;
}
