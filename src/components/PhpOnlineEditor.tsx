"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, Copy, ExternalLink, FileCode2 } from "lucide-react";

export const PHP_ONLINE_EDITOR_URL =
  "https://www.w3schools.com/php/phptryit.asp?filename=tryphp_intro";

/** Copy the source itself, never HTML or rendered text, so newlines and indentation survive. */
export async function copyExactCode(code: string, clipboard: Pick<Clipboard, "writeText">) {
  await clipboard.writeText(code);
}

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
    <section className="card php-guide p-4 sm:p-6" aria-labelledby="online-php-title">
      <span className="chip mb-3">Bez instalacji</span>
      <h2 id="online-php-title" className="text-xl font-black">
        Ćwicz w przeglądarce
      </h2>
      <p className="muted mt-2 text-sm leading-6">Edytor otworzy się w nowej karcie. Możesz wracać między nim a lekcją.</p>
      <ol className="my-4 list-decimal space-y-2 pl-5 leading-7">
        <li>Kliknij <strong>Kopiuj kod</strong> przy wybranym przykładzie.</li>
        <li>Otwórz <strong>W3Schools Tryit</strong> przyciskiem poniżej.</li>
        <li>Zastąp całą zawartość edytora skopiowanym kodem (razem ze znacznikiem <code>&lt;?php</code>).</li>
        <li>Kliknij <strong>Run</strong>, porównaj wynik i spróbuj zmienić dane.</li>
      </ol>
      <PhpEditorLink className="btn btn-primary php-guide-link" />
      <p className="muted mt-3 text-sm leading-7">
        To zewnętrzny edytor. Kod nie wkleja się automatycznie; do tego kursu nie musisz instalować XAMPP.
        W3Schools nie pozwala osadzić tego edytora w ClassHub, dlatego otwieramy go osobno.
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
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");
  const [manualOpen, setManualOpen] = useState(false);
  const manualRef = useRef<HTMLTextAreaElement>(null);
  const manualId = useId();
  const lineCount = code.split("\n").length;
  const lineLabel = lineCount === 1 ? "wiersz" : lineCount % 10 >= 2 && lineCount % 10 <= 4 && (lineCount % 100 < 12 || lineCount % 100 > 14) ? "wiersze" : "wierszy";

  useEffect(() => {
    if (!manualOpen) return;
    const field = manualRef.current;
    field?.focus();
    field?.select();
  }, [manualOpen]);

  async function copyCode() {
    try {
      await copyExactCode(code, navigator.clipboard);
      setCopyState("copied");
    } catch {
      // A textarea preserves source line breaks when clipboard access is denied.
      setCopyState("manual");
      setManualOpen(true);
      if (manualOpen) {
        manualRef.current?.focus();
        manualRef.current?.select();
      }
    }
  }

  return (
    <figure className="php-code my-4 overflow-hidden rounded-2xl">
      <figcaption className="php-code-heading">
        <span><FileCode2 size={16} aria-hidden="true" /> {label}</span>
        <span>{lineCount} {lineLabel}</span>
      </figcaption>
      <pre className="php-code-content" tabIndex={0} aria-label={`Kod ${label}`}>
        <code>{code}</code>
      </pre>
      {runnable && (
        <div className="php-code-actions">
          <div className="php-code-buttons">
            <button type="button" onClick={() => void copyCode()} className="btn php-copy-btn">
              {copyState === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copyState === "copied" ? "Skopiowano" : "Kopiuj kod"}
            </button>
            <PhpEditorLink className="btn php-open-btn" />
          </div>
          <p className="php-copy-status" role="status" aria-live="polite">
            {copyState === "manual"
              ? "Schowek jest niedostępny. Użyj pola do ręcznego kopiowania poniżej."
              : copyState === "copied"
                ? "Skopiowano cały kod z wcięciami i nowymi wierszami. Wklej go w miejsce całej zawartości edytora."
                : "Skopiuj → otwórz edytor → zastąp całą jego zawartość → Run. Kod nie wkleja się automatycznie."}
          </p>
          <button
            type="button"
            className="php-manual-toggle"
            aria-expanded={manualOpen}
            aria-controls={manualId}
            onClick={() => setManualOpen((open) => !open)}
          >
            {manualOpen ? "Ukryj pole do kopiowania" : "Problem z kopiowaniem? Pokaż pole tekstowe"}
          </button>
          {manualOpen && (
            <div id={manualId} className="php-manual-copy">
              <label htmlFor={`${manualId}-field`}>
                Kod źródłowy z zachowanymi nowymi wierszami
              </label>
              <textarea
                id={`${manualId}-field`}
                ref={manualRef}
                value={code}
                readOnly
                wrap="off"
                rows={Math.min(12, Math.max(4, lineCount))}
                spellCheck={false}
              />
              <button type="button" className="btn" onClick={() => { manualRef.current?.focus(); manualRef.current?.select(); }}>
                Zaznacz cały kod
              </button>
              <p>Na telefonie przytrzymaj zaznaczony tekst i wybierz „Kopiuj”. Potem wklej go w edytorze.</p>
            </div>
          )}
        </div>
      )}
    </figure>
  );
}
