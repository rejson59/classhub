"use client";

import { useEffect, useState } from "react";
import { retryPendingAttempts, saveStatus } from "@/lib/client";

export default function SaveNotice() {
  const [status, setStatus] = useState({ pending: 0, storageFailure: false });
  useEffect(() => {
    const update = () => setStatus(saveStatus());
    const retry = () => { update(); void retryPendingAttempts(); };
    update();
    void retryPendingAttempts();
    window.addEventListener("classhub-progress-change", update);
    window.addEventListener("storage", update);
    window.addEventListener("online", retry);
    window.addEventListener("rj:session-change", retry);
    return () => {
      window.removeEventListener("classhub-progress-change", update);
      window.removeEventListener("storage", update);
      window.removeEventListener("online", retry);
      window.removeEventListener("rj:session-change", retry);
    };
  }, []);
  if (!status.pending && !status.storageFailure) return null;
  return (
    <div className="mx-auto mt-3 w-full max-w-5xl px-4" role="status" aria-live="polite">
      <div className="card flex flex-wrap items-center justify-between gap-2 p-3 text-sm font-semibold">
        <span>{status.storageFailure
          ? "Nie udało się zapisać wyniku w tej przeglądarce. Sprawdź ustawienia pamięci; ostatni wynik może zostać utracony."
          : `Wyniki oczekują na synchronizację (${status.pending}). Zostają na tym urządzeniu; nie czyść danych przeglądarki. Jeśli połączenie zerwało się podczas zapisu, ponowienie może podwoić wynik.`}</span>
        {status.pending > 0 && <button type="button" className="btn !px-3 !py-2" onClick={() => void retryPendingAttempts()}>Ponów zapis</button>}
      </div>
    </div>
  );
}
