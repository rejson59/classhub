"use client";

import { useCallback, useEffect, useState } from "react";
import { completeLesson, LESSON_EVENT, readLessonCompletions, syncLessons } from "./lesson-sync";

/** Guests stay local; signed-in completions use an isolated account cache and RPC. */
export function useLessonProgress(storageKey: string, validIds: string[]) {
  const [completed, setCompleted] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const validKey = validIds.join(",");
  useEffect(() => {
    const read = () => {
      try {
        setCompleted([...new Set(readLessonCompletions(storageKey).filter(id => validKey.split(",").includes(id)))]);
        setStorageError(false);
      } catch { setCompleted([]); setStorageError(true); }
      setReady(true);
    };
    const refresh = () => { read(); void syncLessons(); };
    const onStorage = (event: StorageEvent) => {
      if (event.key === "rejson_community_session_v1" || event.key === null) refresh();
      else read();
    };
    const frame = requestAnimationFrame(refresh);
    window.addEventListener(LESSON_EVENT, read);
    window.addEventListener("rj:session-change", refresh);
    window.addEventListener("storage", onStorage);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(LESSON_EVENT, read);
      window.removeEventListener("rj:session-change", refresh);
      window.removeEventListener("storage", onStorage);
    };
  }, [storageKey, validKey]);
  const complete = useCallback((id: string) => {
    if (!validKey.split(",").includes(id)) return;
    try { completeLesson(storageKey, id); }
    catch { setCompleted(previous => [...new Set([...previous, id])]); setStorageError(true); }
  }, [storageKey, validKey]);
  return { completed, ready, complete, storageError };
}
