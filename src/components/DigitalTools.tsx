"use client";

import { useState } from "react";
import { clockD, decode, mux, nextCounter, type Bit } from "@/lib/digital";

function BitButton({ label, value, onChange }: { label: string; value: Bit; onChange: (value: Bit) => void }) {
  return <button type="button" className={`pi-bit-toggle ${value ? "is-on" : ""}`} aria-label={`${label}: ${value}`} aria-pressed={Boolean(value)} onClick={() => onChange(value ? 0 : 1)}><span>{label}</span><b>{value}</b></button>;
}

export function RoutingLab() {
  const [d0, setD0] = useState<Bit>(0);
  const [d1, setD1] = useState<Bit>(1);
  const [s, setS] = useState<Bit>(0);
  const [a, setA] = useState<Bit>(0);
  const [b, setB] = useState<Bit>(0);
  return <div className="pi-tools-grid">
    <section className="pi-tool card p-5 md:p-6" aria-labelledby="mux-title">
      <div className="pi-tool-head"><div><p className="pi-eyebrow">Wybór sygnału</p><h3 id="mux-title">Multiplekser 2:1</h3><p className="muted">Zmieniaj wejścia i sprawdź, którą drogą przechodzi sygnał.</p></div></div>
      <div className="pi-toggle-row"><BitButton label="D0" value={d0} onChange={setD0} /><BitButton label="D1" value={d1} onChange={setD1} /><BitButton label="S" value={s} onChange={setS} /></div>
      <div className="pi-result-big" role="status"><span>Wybrano D{s} → Y</span><strong>{mux(d0, d1, s)}</strong><code>Y = ¬{s} · {d0} + {s} · {d1}</code></div>
      <table className="pi-truth"><caption>Reguła wyboru</caption><thead><tr><th scope="col">S</th><th scope="col">Y</th></tr></thead><tbody><tr><td>0</td><td>D0</td></tr><tr><td>1</td><td>D1</td></tr></tbody></table>
    </section>
    <section className="pi-tool card p-5 md:p-6" aria-labelledby="decoder-title">
      <div className="pi-tool-head"><div><p className="pi-eyebrow">Adres → jedna linia</p><h3 id="decoder-title">Dekoder 2:4</h3><p className="muted">Wyjścia aktywne jedynką, A jest starszym bitem adresu.</p></div></div>
      <div className="pi-toggle-row"><BitButton label="A" value={a} onChange={setA} /><BitButton label="B" value={b} onChange={setB} /></div>
      <div className="pi-expression-readout" role="status">Adres {a}{b}₂ = {2 * a + b}. Aktywne Y{2 * a + b}.</div>
      <table className="pi-truth"><caption>Wyjścia dekodera</caption><thead><tr>{[0, 1, 2, 3].map(i => <th key={i} scope="col">Y{i}</th>)}</tr></thead><tbody><tr>{decode(a, b).map((value, i) => <td key={i}><strong>{value}</strong></td>)}</tr></tbody></table>
    </section>
  </div>;
}

export function MemoryLab() {
  const [d, setD] = useState<Bit>(0);
  const [en, setEn] = useState<Bit>(1);
  const [q, setQ] = useState<Bit>(0);
  const [edges, setEdges] = useState(0);
  const [message, setMessage] = useState("Zmień D — Q zmieni się dopiero po zboczu z EN=1.");
  return <section className="pi-tool card p-5 md:p-6" aria-labelledby="memory-title">
    <div className="pi-tool-head"><div><p className="pi-eyebrow">Pamięć jednego bitu</p><h3 id="memory-title">Przerzutnik D z zezwoleniem</h3><p className="muted">Zbocze narastające pobiera D tylko przy EN=1. Reset działa natychmiast.</p></div></div>
    <div className="pi-toggle-row"><BitButton label="D" value={d} onChange={setD} /><BitButton label="EN" value={en} onChange={setEn} /></div>
    <div className="pi-result-big"><span>Zapamiętany stan Q</span><strong data-testid="memory-q">{q}</strong><code>Liczba zboczy: {edges}</code></div>
    <div className="pi-hero-actions"><button type="button" className="pi-primary" onClick={() => { const next = clockD(q, d, en); setQ(next); setEdges(v => v + 1); setMessage(en ? `Zbocze ↑: zapisano D=${d}, Q=${next}.` : `Zbocze ↑: EN=0, zachowano Q=${q}.`); }}>Zbocze zegara ↑</button><button type="button" className="pi-secondary" onClick={() => { setQ(0); setEdges(0); setMessage("Reset: Q=0. Wejścia D i EN pozostają bez zmian."); }}>Reset pamięci</button></div>
    <p className="pi-expression-readout" role="status">{message}</p>
  </section>;
}

export function CounterLab() {
  const [count, setCount] = useState(0);
  const [wrapped, setWrapped] = useState(false);
  return <section className="pi-tool card p-5 md:p-6" aria-labelledby="counter-title">
    <div className="pi-tool-head"><div><p className="pi-eyebrow">Układ sekwencyjny</p><h3 id="counter-title">Licznik 4-bitowy</h3><p className="muted">Jedno kliknięcie to jedno zbocze. Po 15 następuje 0 (modulo 16).</p></div></div>
    <div className="pi-result-big" role="status"><span>Stan Q3 Q2 Q1 Q0</span><strong data-testid="counter-bits">{count.toString(2).padStart(4, "0")}</strong><code>Dziesiętnie: {count}</code><span>{wrapped ? "Przepełnienie: 1111 → 0000" : "16 stanów · wartości 0–15"}</span></div>
    <div className="pi-hero-actions"><button type="button" className="pi-primary" onClick={() => { setWrapped(count === 15); setCount(nextCounter(count)); }}>Impuls +1</button><button type="button" className="pi-secondary" onClick={() => { setCount(0); setWrapped(false); }}>Reset licznika</button></div>
    <p className="muted mt-3 text-sm">To model logiczny ustalonego stanu — nie symuluje opóźnień rzeczywistych przerzutników.</p>
  </section>;
}
