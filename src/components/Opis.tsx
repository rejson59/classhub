"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { Brain, Check, Circle, Eye, EyeOff, Home, RotateCcw, Save } from "lucide-react";
import { saveAttempts } from "@/lib/client";
import { Header, Ring, SpeakBtn } from "./ui";

const EXAMPLE =
  "Ich heiße Robert. Ich bin 14 Jahre alt. Ich komme aus Polen und ich wohne in Chrzanów. Ich bin Schüler. Ich mag Sport.";

const STARTERS = [
  "Ich heiße ",
  "Ich bin ",
  " Jahre alt. ",
  "Ich komme aus ",
  "Ich wohne in ",
  "Ich bin Schüler. ",
  "Ich mag ",
  "Ich spiele ",
  "und ich ",
];

type Crit = { key: string; label: string; hint: string; test: (t: string, sentences: number) => boolean };

const CRITS: Crit[] = [
  { key: "name", label: "Imię", hint: "Ich heiße … / Mein Name ist …", test: (t) => /(ich hei(ß|ss)e|mein name ist)\s+\S+/.test(t) },
  { key: "age", label: "Wiek", hint: "Ich bin … Jahre alt.", test: (t) => /ich bin\s+\d{1,2}\s+jahre\s+alt/.test(t) },
  { key: "from", label: "Skąd", hint: "Ich komme aus …", test: (t) => /ich komme aus\s+\S+/.test(t) },
  { key: "live", label: "Gdzie mieszkasz", hint: "Ich wohne in …", test: (t) => /ich wohne in\s+\S+/.test(t) },
  {
    key: "job",
    label: "Kim jesteś",
    hint: "Ich bin Schüler / Schülerin.",
    test: (t) => /ich bin\s+(schüler|schülerin|schueler|schuelerin|student|studentin)/.test(t),
  },
  {
    key: "hobby",
    label: "Hobby",
    hint: "Ich mag … / Ich spiele …",
    test: (t) => /(ich mag|mein hobby|ich spiele|ich höre|ich hoere|ich lese|ich schwimme|ich fahre|ich mache|mein lieblingsessen)\s+\S+/.test(t),
  },
  { key: "len", label: "4–5 zdań", hint: "Napisz 4 lub 5 zdań.", test: (_t, n) => n >= 4 && n <= 5 },
];

function countSentences(t: string) {
  return t.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.split(/\s+/).filter(Boolean).length >= 2).length;
}

export default function Opis() {
  const [text, setText] = useState("");
  const [showEx, setShowEx] = useState(false);
  const [checked, setChecked] = useState(false);
  const ta = useRef<HTMLTextAreaElement>(null);

  const low = text.toLowerCase().replace(/\s+/g, " ");
  const sentences = useMemo(() => countSentences(text), [text]);
  const marks = CRITS.map((c) => ({ ...c, ok: c.test(low, sentences) }));
  const score = marks.filter((m) => m.ok).length;
  const pct = Math.round((score / CRITS.length) * 100);

  const insert = (s: string) => {
    setChecked(false);
    setText((t) => t + s);
    ta.current?.focus();
  };

  const submit = () => {
    setChecked(true);
    saveAttempts(marks.map((m) => ({ skill: "opis", key: `o:${m.key}`, correct: m.ok })));
  };

  return (
    <>
      <Header back="/niemiecki" title="Opisz siebie" />
      <main className="mx-auto w-full max-w-2xl px-4 pb-16 pt-6">
        <div className="card p-4">
          <textarea
            ref={ta}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setChecked(false);
            }}
            rows={7}
            placeholder="Ich heiße …"
            autoCapitalize="sentences"
            spellCheck={false}
            className="input"
            style={{ fontSize: "1.1rem", resize: "vertical", lineHeight: 1.6 }}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {["ä", "ö", "ü", "ß"].map((c) => (
              <button key={c} className="tok" onClick={() => insert(c)}>
                {c}
              </button>
            ))}
            <span className="mx-1 w-px" style={{ background: "var(--line)" }} />
            {STARTERS.map((s) => (
              <button key={s} className="chip cursor-pointer" onClick={() => insert(s)}>
                {s.trim()}
              </button>
            ))}
          </div>
        </div>

        {/* LIVE CHECKLIST */}
        <div className="card mt-5 p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Ring value={pct} size={56} color="var(--c6)" />
              <span className="chip">{sentences} zdań</span>
            </div>
            <button className="btn" onClick={() => setShowEx((v) => !v)} aria-label="Przykład">
              {showEx ? <EyeOff size={18} /> : <Eye size={18} />} Wzór
            </button>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {marks.map((m) => (
              <li
                key={m.key}
                className="flex items-center gap-3 rounded-2xl border-2 px-3 py-2"
                style={{
                  borderColor: m.ok ? "var(--good)" : "color-mix(in srgb, var(--line) 35%, transparent)",
                  background: m.ok ? "color-mix(in srgb, var(--good) 15%, var(--card))" : "transparent",
                }}
              >
                {m.ok ? <Check size={20} style={{ color: "var(--good)" }} strokeWidth={3.5} /> : <Circle size={20} className="muted" />}
                <div className="min-w-0">
                  <div className="font-black leading-tight">{m.label}</div>
                  <div className="muted truncate text-xs font-semibold">{m.hint}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {showEx && (
          <div className="card pop mt-5 flex items-start gap-3 p-4" style={{ background: "var(--card2)" }}>
            <p className="flex-1 text-lg font-bold leading-relaxed">{EXAMPLE}</p>
            <SpeakBtn text={EXAMPLE} small={false} />
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <button className="btn" onClick={() => { setText(""); setChecked(false); }} disabled={!text} aria-label="Wyczyść">
            <RotateCcw size={18} />
          </button>
          <button className="btn btn-primary flex-1" onClick={submit} disabled={text.trim().length < 5}>
            <Save size={18} /> Zapisz wynik
          </button>
        </div>

        {checked && (
          <div className="card pop mt-5 p-5 text-center">
            <div className="hand text-3xl font-black">
              {score === CRITS.length ? "Perfekt!" : score >= 5 ? "Prawie idealnie" : "Dopisz brakujące elementy"}
            </div>
            <div className="muted font-bold">
              {score} / {CRITS.length}
            </div>
            <div className="mt-4 flex justify-center gap-3">
              <Link href="/coach" className="btn" aria-label="Trener nauki">
                <Brain size={20} />
              </Link>
              <Link href="/niemiecki" className="btn" aria-label="Niemiecki">
                <Home size={20} />
              </Link>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
