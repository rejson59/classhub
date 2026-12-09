"use client";

import { useRef, useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";

export const PHP_ONLINE_EDITOR_URL =
  "https://www.w3schools.com/php/phptryit.asp?filename=tryphp_intro";

export function PhpEditorLink({ className = "btn" }: { className?: string }) {
  return (
    <a
      href={PHP_ONLINE_EDITOR_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <ExternalLink size={16} className="shrink-0" /> Otwórz edytor W3Schools
      <span className="sr-only"> (nowa karta)</span>
    </a>
  );
}

export function PhpOnlineGuide() {
  return (
    <section className="card p-5 sm:p-6" aria-labelledby="online-php-title">
      <span className="chip mb-3">Bez instalacji i własnego serwera</span>
      <h2 id="online-php-title" className="text-xl font-black">
        Ćwicz od razu w przeglądarce
      </h2>
      <ol className="my-4 list-decimal space-y-2 pl-5 leading-7">
        <li>
          Przewidź wynik przykładu i kliknij pod nim <strong>Kopiuj kod</strong>
          .
        </li>
        <li>
          Otwórz <strong>W3Schools Tryit</strong> przyciskiem poniżej.
        </li>
        <li>
          Zastąp całą zawartość edytora skopiowanym kodem (razem ze znacznikiem{" "}
          <code>&lt;?php</code>).
        </li>
        <li>
          Kliknij <strong>Run</strong>, porównaj wynik i spróbuj zmienić dane.
        </li>
      </ol>
      <PhpEditorLink className="btn btn-primary" />
      <p className="muted mt-3 text-sm leading-7">
        To zewnętrzny edytor otwierany w nowej karcie. Kod nie wkleja się
        automatycznie — decydujesz, co w nim uruchomisz. Do tego kursu nie
        musisz instalować XAMPP.
      </p>
    </section>
  );
}

export function PhpCodeExample({
  code,
  label = "PHP",
  runnable = true,
}: {
  code: string;
  label?: string;
  runnable?: boolean;
}) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">(
    "idle",
  );
  const codeRef = useRef<HTMLElement>(null);
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState("copied");
    } catch {
      // Selection stays visible when clipboard permissions / browser support are missing.
      if (codeRef.current) {
        const range = document.createRange();
        range.selectNodeContents(codeRef.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setCopyState("manual");
    }
  }
  return (
    <figure className="php-code my-4 overflow-hidden rounded-2xl">
      <figcaption className="border-b border-white/15 px-4 py-2 text-xs font-bold tracking-widest text-slate-300">
        {label}
      </figcaption>
      <pre
        className="overflow-x-auto p-4 text-sm leading-7"
        tabIndex={0}
        aria-label={label}
      >
        <code ref={codeRef}>{code}</code>
      </pre>
      {runnable && (
        <div className="border-t border-white/15 p-4">
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={copyCode} className="btn text-sm">
              {copyState === "copied" ? (
                <Check size={16} />
              ) : (
                <Copy size={16} />
              )}
              {copyState === "copied" ? "Skopiowano kod" : "Kopiuj kod"}
            </button>
            <PhpEditorLink className="btn text-sm" />
          </div>
          <p className="mt-3 text-xs leading-6 text-slate-300" role="status">
            {copyState === "manual"
              ? "Nie udało się użyć schowka. Kod został zaznaczony — skopiuj go ręcznie (Ctrl+C / ⌘C lub menu kopiowania)."
              : copyState === "copied"
                ? "Kod jest w schowku. Otwórz edytor, zastąp całą jego zawartość, wklej kod i kliknij Run."
                : "Skopiuj → otwórz edytor → zastąp całą jego zawartość → Run. Kod nie wkleja się automatycznie."}
          </p>
        </div>
      )}
    </figure>
  );
}
