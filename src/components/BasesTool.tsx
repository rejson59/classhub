"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, Info, RotateCcw, Table2 } from "lucide-react";
import {
  BASE_INFO,
  BASE_ORDER,
  NIBBLES,
  baseLabel,
  conversionSteps,
  findInvalidDigit,
  groupedBinary,
  parseInBase,
  placeExpansion,
  superscript,
  toBase,
  type Base,
} from "@/lib/number-systems";

const MAX = 255;

function resultLines(input: string, from: Base): { base: Base; value: string }[] | null {
  const value = parseInBase(input, from);
  if (value === null) return null;
  return BASE_ORDER.map((base) => ({ base, value: toBase(value, base) }));
}

export function BaseConverter() {
  const [input, setInput] = useState("101101");
  const [from, setFrom] = useState<Base>(2);
  const [stepsOpen, setStepsOpen] = useState(false);
  const value = parseInBase(input, from);
  const invalid = input.trim() ? findInvalidDigit(input, from) : null;
  const results = resultLines(input, from);
  const steps = useMemo(
    () => (value === null ? [] : conversionSteps(input, from, 10)),
    [input, from, value],
  );

  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><ArrowLeftRight size={15} aria-hidden="true" /> Konwerter</p>
          <h3>Zamień liczbę między systemami</h3>
          <p className="muted text-sm">Wszystkie cztery zapisy naraz. Wpisz cyfry, litery A–F, spacje lub przedrostek 0b/0o/0x.</p>
        </div>
      </div>
      <div className="pi-converter-grid">
        <label className="pi-field">
          <span>Liczba do zamiany</span>
          <input
            className="input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={from === 2 ? "np. 101101" : from === 16 ? "np. 2AF" : "np. 45"}
            inputMode={from === 16 ? "text" : "numeric"}
            autoComplete="off"
            spellCheck={false}
            aria-invalid={invalid !== null}
            aria-describedby="converter-status"
          />
        </label>
        <label className="pi-field">
          <span>System źródłowy</span>
          <select className="pi-select" value={from} onChange={(event) => setFrom(Number(event.target.value) as Base)}>
            {BASE_ORDER.map((base) => (
              <option key={base} value={base}>{BASE_INFO[base].name} (b = {base})</option>
            ))}
          </select>
        </label>
      </div>
      <p id="converter-status" className="pi-status" aria-live="polite">
        {!input.trim() && "Wpisz liczbę, aby zobaczyć wynik."}
        {invalid !== null && `Cyfra „${invalid}” nie istnieje w systemie ${BASE_INFO[from].name.toLowerCase()} (dozwolone: ${BASE_INFO[from].digitSet}).`}
        {results && value !== null && `Wartość dziesiątkowa: ${value}. Zakres wyniku: 0–255.`}
      </p>
      <div className="pi-result-grid" aria-live="polite">
        {results?.map((result) => (
          <div key={result.base} className={`pi-result ${result.base === 10 ? "is-main" : ""}`}>
            <span className="pi-result-name">{BASE_INFO[result.base].name}</span>
            <strong>{result.value}</strong>
            <span>b = {result.base}{BASE_INFO[result.base].prefix ? ` · przedrostek ${BASE_INFO[result.base].prefix}` : ""}</span>
          </div>
        ))}
        {!results && (
          <div className="pi-result-empty">Popraw liczbę, a pojawią się tu cztery zapisy.</div>
        )}
      </div>
      {steps.length > 0 && (
        <details className="pi-details" open={stepsOpen} onToggle={(event) => setStepsOpen(event.currentTarget.open)}>
          <summary>Jak to policzono? (do systemu dziesiątkowego)</summary>
          <ol className="pi-steps">
            {steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </details>
      )}
      <p className="pi-privacy">Obliczenia wykonują się w Twojej przeglądarce — nic nie jest wysyłane.</p>
    </div>
  );
}

export function PlaceValueTable() {
  const [input, setInput] = useState("1011");
  const [from, setFrom] = useState<Base>(2);
  const invalid = input.trim() ? findInvalidDigit(input, from) : null;
  const value = parseInBase(input, from);
  const expansion = value !== null ? placeExpansion(input, from) : null;
  // Show the digits actually typed (spaces removed) to make positions obvious.
  const digits = input.trim().replace(/[\s_]/g, "").replace(/^0[bBoOxX]/, "");

  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><Table2 size={15} aria-hidden="true" /> Wagi pozycji</p>
          <h3>Co robi każda cyfra?</h3>
          <p className="muted text-sm">Zobacz, jak cyfry zamieniają się na wartość. Cyfry zmieniają się w locie.</p>
        </div>
      </div>
      <div className="pi-place-controls">
        <label className="pi-field">
          <span>Liczba</span>
          <input
            className="input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            inputMode={from === 16 ? "text" : "numeric"}
            autoComplete="off"
            spellCheck={false}
            aria-invalid={invalid !== null}
          />
        </label>
        <label className="pi-field">
          <span>System</span>
          <select className="pi-select" value={from} onChange={(event) => setFrom(Number(event.target.value) as Base)}>
            {BASE_ORDER.map((base) => (
              <option key={base} value={base}>{BASE_INFO[base].name} (b = {base})</option>
            ))}
          </select>
        </label>
      </div>
      {invalid !== null || value === null || digits.length === 0 ? (
        <p className="pi-status" role="status">
          {digits.length === 0
            ? "Wpisz co najmniej jedną cyfrę."
            : `„${invalid ?? input}” nie jest poprawną liczbą w systemie ${BASE_INFO[from].name.toLowerCase()}. Dozwolone cyfry: ${BASE_INFO[from].digitSet}.`}
        </p>
      ) : (
        <>
          <div className="pi-place-wrap">
            <table className="pi-place-table">
              <caption className="sr-only">Wartość każdej cyfry liczby {digits} w systemie o podstawie {from}</caption>
              <thead>
                <tr>
                  <th scope="row">Cyfra</th>
                  {(digits.split("")).map((digit, index) => <td key={`d-${index}`} className="is-digit">{digit.toUpperCase()}</td>)}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Pozycja</th>
                  {(digits.split("")).map((_, index) => <td key={`p-${index}`}>{digits.length - 1 - index}</td>)}
                </tr>
                <tr>
                  <th scope="row">Waga</th>
                  {(digits.split("")).map((_, index) => {
                    const power = digits.length - 1 - index;
                    return <td key={`w-${index}`}>{from}<sup>{power}</sup> = {from ** power}</td>;
                  })}
                </tr>
                <tr>
                  <th scope="row">Iloczyn</th>
                  {(digits.split("")).map((digit, index) => {
                    const power = digits.length - 1 - index;
                    const digitValue = parseInt(digit, 36);
                    const weight = from ** power;
                    return (
                      <td key={`m-${index}`} className={digitValue ? "is-on" : "is-off"}>
                        {digitValue}·{weight} = {digitValue * weight}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="pi-sum-line">
            {expansion ?? `${baseLabel(digits.toUpperCase(), from)} = ${value}`}
          </p>
          <p className="pi-hint"><Info size={15} aria-hidden="true" /> Waga pozycji to podstawa podniesiona do potęgi równej numerowi pozycji od prawej, licząc od 0.</p>
        </>
      )}
    </div>
  );
}

export function NibbleLookup() {
  const [filter, setFilter] = useState("");
  const rows = NIBBLES.filter((row) => {
    const needle = filter.trim().toLowerCase();
    if (!needle) return true;
    return (
      row.binary.includes(needle) ||
      row.hex.toLowerCase().includes(needle) ||
      String(row.decimal).includes(needle) ||
      row.octal.includes(needle)
    );
  });
  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><RotateCcw size={15} aria-hidden="true" /> Ściąga</p>
          <h3>Tablica 0–F</h3>
          <p className="muted text-sm">Jedna cyfra szesnastkowa to 4 bity, a ósemkowa — 3 bity. Wyszukaj wartość:</p>
        </div>
        <label className="pi-field pi-filter">
          <span className="sr-only">Filtruj tablicę</span>
          <input className="input" value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="np. A, 1010, 10" autoComplete="off" />
        </label>
      </div>
      <div className="pi-table-wrap">
        <table className="tbl">
          <thead>
            <tr><th>Dziesiętnie</th><th>Dwójkowo (4 bity)</th><th>Ósemkowo</th><th>Szesnastkowo</th><th>Grupy bitów</th></tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.decimal}>
                <td className="pi-num">{row.decimal}</td>
                <td className="pi-mono">{row.binary}</td>
                <td className="pi-mono">{row.octal}</td>
                <td className="pi-mono pi-hex">{row.hex}</td>
                <td className="pi-mono muted">{row.binary.match(/.{1,4}/g)?.join(" ")}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={5} className="muted">Brak pasujących wartości.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function KeyNumbers() {
  const items = Array.from({ length: 17 }, (_, power) => ({ power, value: 2 ** power }));
  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><Info size={15} aria-hidden="true" /> Na pamięć</p>
          <h3>Potęgi dwójki</h3>
          <p className="muted text-sm">Te wartości warto znać: 2¹⁰ to KiB, 2²⁰ to MiB, a 2³⁰ to GiB.</p>
        </div>
      </div>
      <div className="pi-power-grid">
        {items.map((item) => (
          <div key={item.power} className="pi-power">
            <span>2{superscript(item.power)}</span>
            <strong>{item.value.toLocaleString("pl-PL")}</strong>
          </div>
        ))}
      </div>
      <div className="pi-prefix-grid">
        <div><strong>1 KiB</strong><span>1024 B = 2¹⁰ B</span></div>
        <div><strong>1 MiB</strong><span>1 048 576 B = 2²⁰ B</span></div>
        <div><strong>1 GiB</strong><span>1 073 741 824 B = 2³⁰ B</span></div>
        <div><strong>1 kB</strong><span>1000 B (dziesiętnie)</span></div>
      </div>
      <p className="pi-hint"><Info size={15} aria-hidden="true" /> 8 bitów to bajt. Bajt przyjmuje 256 wartości (0–255), a 4 bity to jeden nibble — jedna cyfra szesnastkowa.</p>
      <p className="pi-mono muted text-xs">Przykład: 255₁₀ = 11111111₂ = {groupedBinary(255)}₂ (grupy), 377₈ = FF₁₆.</p>
    </div>
  );
}
