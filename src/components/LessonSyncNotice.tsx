"use client";

import { useEffect, useState } from "react";
import { hasLocalLessons, importLocalLessons, LESSON_EVENT, lessonSyncStatus, syncLessons } from "@/lib/lesson-sync";
import { readCommunitySession } from "@/lib/supabase";

export default function LessonSyncNotice() {
  const [status, setStatus] = useState("guest");
  const [canImport, setCanImport] = useState(false);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    const read = () => {
      setStatus(lessonSyncStatus());
      try { setCanImport(Boolean(readCommunitySession()) && hasLocalLessons()); }
      catch { setStorageError(true); }
    };
    const refresh = () => { read(); void syncLessons(); };
    const onStorage = (event: StorageEvent) => {
      if (event.key === "rejson_community_session_v1" || event.key === null) refresh();
      else read();
    };
    refresh();
    const timer = window.setInterval(() => { if (document.visibilityState === "visible") void syncLessons(); }, 60000);
    window.addEventListener(LESSON_EVENT, read);
    window.addEventListener("rj:session-change", refresh);
    window.addEventListener("online", refresh);
    window.addEventListener("focus", refresh);
    window.addEventListener("storage", onStorage);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener(LESSON_EVENT, read);
      window.removeEventListener("rj:session-change", refresh);
      window.removeEventListener("online", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  if (status === "guest") return null;
  return <aside className="mx-auto w-full max-w-5xl px-4 pt-3 text-sm" aria-label="Synchronizacja lekcji">
    <p role="status" className="muted">{storageError ? "Przeglądarka blokuje zapis postępu." : status === "saved" ? "Zaliczenia lekcji zsynchronizowane z kontem." : status === "error" ? "Zaliczenia czekają na synchronizację. Sprawdź połączenie lub zaloguj się ponownie. Nie czyść danych przeglądarki." : "Synchronizuję zaliczenia lekcji…"}</p>
    <button type="button" className="btn btn-ghost mt-1" disabled={status === "syncing"} onClick={() => void syncLessons()}>Synchronizuj lekcje</button>
    {canImport && <details className="mt-2"><summary className="cursor-pointer font-bold">Brakuje dawnych zaliczeń z tego urządzenia?</summary><p className="muted my-2">Starsza wersja zapisywała lekcje wyłącznie lokalnie, bez właściciela. Jeśli to Twoje zaliczenia, możesz dodać je do aktualnego konta. Użyj tej opcji na urządzeniu, na którym widziałeś swój dotychczasowy postęp.</p><button type="button" className="btn" onClick={() => {
      const session = readCommunitySession();
      if (session && window.confirm(`Dodać lokalne zaliczenia PHP i informatyki do konta ${session.username}? Zrób to tylko, jeśli należą do Ciebie.`)) {
        try { void importLocalLessons(); } catch { setStorageError(true); }
      }
    }}>Dodaj lokalne zaliczenia do mojego konta</button></details>}
  </aside>;
}
