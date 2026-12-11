"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

/**
 * Local, per-chapter lesson completion. The key must be unique per chapter so
 * that finishing one chapter never marks lessons of another as done.
 */
export function useLessonProgress(storageKey: string, validIds: string[]) {
  const [completed, setCompleted] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  // A stable primitive key avoids re-subscribing on every parent render.
  const validKey = useMemo(() => validIds.join(","), [validIds]);

  useEffect(() => {
    const valid = validKey.split(",");
    const read = () => {
      try {
        const data: unknown = JSON.parse(localStorage.getItem(storageKey) || "[]");
        setCompleted(
          Array.isArray(data)
            ? [
                ...new Set(
                  data.filter(
                    (id): id is string => typeof id === "string" && valid.includes(id),
                  ),
                ),
              ]
            : [],
        );
      } catch {
        setStorageError(true);
      }
      setReady(true);
    };
    const frame = requestAnimationFrame(read);
    window.addEventListener("storage", read);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", read);
    };
  }, [storageKey, validKey]);

  const complete = useCallback(
    (id: string) => {
      setCompleted((previous) => {
        const next = [...new Set([...previous, id])];
        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          setStorageError(true);
        }
        return next;
      });
    },
    [storageKey],
  );

  return { completed, ready, complete, storageError };
}
