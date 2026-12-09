"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Brain, Check, Home, RotateCcw, Trophy, X } from "lucide-react";
import {
  DEFAULT_COUNT,
  generateFor,
  generateMix,
  type Q,
  type SkillQuizId,
} from "@/lib/exercises";
import { fetchProgress, keyLabel, saveAttempts, speak } from "@/lib/client";
import { norm } from "@/lib/german";
import { SKILLS, SKILL_MAP, type SkillId } from "@/lib/skills";
import { Header, Marked, Ring, SpeakBtn } from "./ui";
import SaveNotice from "./SaveNotice";

type Mode = SkillQuizId | "mix" | "weak";
type Result = { skill: SkillId; key: string; correct: boolean };

const QUIZ_SKILLS = SKILLS.filter((s) => s.id !== "opis").map((s) => s.id) as SkillQuizId[];

export default function Quiz({ mode }: { mode: Mode }) {
  const [qs, setQs] = useState<Q[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [fb, setFb] = useState<null | { correct: boolean }>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [round, setRound] = useState(0);

  useEffect(() => {
    let alive = true;
    (async () => {
      const p = await fetchProgress();
      const weakAll = p ? Object.values(p.skills).flatMap((s) => s.weak) : [];
      let list: Q[];
      if (mode === "mix") {
        list = generateMix({ pytania: 2, polacz: 2, zdania: 2, liczby: 2, czasowniki: 2 }, weakAll);
      } else if (mode === "weak") {
        const w = QUIZ_SKILLS.map((s) => ({ s, w: 100 - (p?.skills[s].mastery ?? 0) + 10 }));
        const total = w.reduce((a, b) => a + b.w, 0);
        const counts: Partial<Record<SkillQuizId, number>> = {};
        w.forEach((x) => (counts[x.s] = Math.max(1, Math.round((x.w / total) * 12))));
        list = generateMix(counts, weakAll);
      } else {
        list = generateFor(mode, DEFAULT_COUNT[mode], p?.skills[mode].weak ?? []);
      }
      if (!alive) return;
      setQs(list);
      setIdx(0);
      setFb(null);
      setResults([]);
    })();
    return () => {
      alive = false;
    };
  }, [mode, round]);

  const onAnswer = (correct: boolean) => {
    if (!qs || fb) return;
    const q = qs[idx];
    setFb({ correct });
    const result = { skill: q.skill, key: q.key, correct };
    setResults((r) => [...r, result]);
    void saveAttempts([result]);
  };

  const next = () => {
    if (!qs) return;
    if (idx + 1 >= qs.length) {
      setIdx(qs.length);
    } else {
      setIdx(idx + 1);
      setFb(null);
    }
  };

  const title = mode === "mix" ? "Mini sprawdzian" : mode === "weak" ? "Słabe punkty" : SKILL_MAP[mode].title;

  if (!qs) {
    return (
      <>
        <Header back="/niemiecki" title={title} />
        <div className="mx-auto flex max-w-xl justify-center p-16">
          <div className="ring pop" style={{ "--p": 60, "--sz": "70px" } as React.CSSProperties}>
            <Brain size={24} />
          </div>
        </div>
      </>
    );
  }

  if (idx >= qs.length) {
    return <Summary title={title} results={results} onRetry={() => setRound((r) => r + 1)} mode={mode} />;
  }

  const q = qs[idx];
  const meta = SKILL_MAP[q.skill];

  return (
    <>
      <div className="mx-auto w-full max-w-2xl px-4 pt-4">
        <div className="flex items-center gap-3">
          <Link href="/niemiecki" className="icon-btn" aria-label="Zakończ i wróć do niemieckiego">
            <X size={22} />
          </Link>
          <div className="flex flex-1 gap-1.5">
            {qs.map((_, i) => {
              const r = results[i];
              return (
                <i
                  key={i}
                  className="h-3 flex-1 rounded-full border-2"
                  style={{
                    borderColor: "var(--line)",
                    background: r ? (r.correct ? "var(--good)" : "var(--bad)") : i === idx ? "var(--accent)" : "var(--card2)",
                  }}
                />
              );
            })}
          </div>
          <span className="chip" style={{ color: meta.color }}>
            <meta.icon size={15} /> {idx + 1}/{qs.length}
          </span>
        </div>
      </div>

      <SaveNotice />
      <main className="quiz-main mx-auto w-full max-w-2xl px-4 pt-6">
        <div key={`${round}-${idx}`} className="pop">
          <QuestionView q={q} locked={!!fb} onAnswer={onAnswer} />
        </div>
      </main>

      {fb && <FeedbackBar q={q} correct={fb.correct} onNext={next} last={idx + 1 >= qs.length} />}
    </>
  );
}

/* ───────── feedback ───────── */

function correctText(q: Q): string | null {
  if (q.type === "choice") return q.answer;
  if (q.type === "type") return q.shown;
  if (q.type === "build") return q.answer;
  return null;
}

function FeedbackBar({ q, correct, onNext, last }: { q: Q; correct: boolean; onNext: () => void; last: boolean }) {
  const ct = correctText(q);
  const explain = q.type === "choice" || q.type === "type" ? q.explain : undefined;
  const sp = q.type !== "match" ? q.speak : undefined;
  return (
    <div
      className="quiz-feedback rise fixed inset-x-0 bottom-0 z-20 border-t-2 px-4 pt-4"
      style={{
        background: correct ? "color-mix(in srgb, var(--good) 22%, var(--card))" : "color-mix(in srgb, var(--bad) 20%, var(--card))",
        borderColor: "var(--line)",
      }}
    >
      <div className="mx-auto flex max-w-2xl items-center gap-3">
        <div
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2"
          style={{ background: correct ? "var(--good)" : "var(--bad)", borderColor: "var(--line)", color: "#fff" }}
        >
          {correct ? <Check size={28} strokeWidth={3.5} /> : <X size={28} strokeWidth={3.5} />}
        </div>
        <div className="min-w-0 flex-1">
          {correct ? (
            <div className="font-black">Super!</div>
          ) : (
            <>
              <div className="muted text-xs font-bold uppercase">Poprawnie</div>
              <div className="break-words text-lg font-black leading-tight">{ct ?? "—"}</div>
            </>
          )}
          {explain && explain !== ct && <div className="muted mt-0.5 break-words text-sm font-semibold">{explain}</div>}
        </div>
        {sp && <SpeakBtn text={sp} small={false} />}
        <button className="btn btn-primary" onClick={onNext} aria-label={last ? "Zobacz wynik" : "Następne pytanie"} autoFocus>
          {last ? <Trophy size={20} /> : <ArrowRight size={20} />}
        </button>
      </div>
    </div>
  );
}

/* ───────── question views ───────── */

function QuestionView({ q, locked, onAnswer }: { q: Q; locked: boolean; onAnswer: (c: boolean) => void }) {
  switch (q.type) {
    case "choice": return <ChoiceQ q={q} locked={locked} onAnswer={onAnswer} />;
    case "type": return <TypeQ q={q} locked={locked} onAnswer={onAnswer} />;
    case "build": return <BuildQ q={q} locked={locked} onAnswer={onAnswer} />;
    case "match": return <MatchQ q={q} onAnswer={onAnswer} />;
  }
}

function Prompt({ children, sub, speakText }: { children: React.ReactNode; sub?: string; speakText?: string }) {
  return (
    <div className="mb-6">
      {sub && <div className="muted mb-2 text-sm font-bold uppercase tracking-wide">{sub}</div>}
      <div className="flex items-start gap-3">
        <div className="card flex-1 p-5 text-2xl font-black leading-snug">{children}</div>
        {speakText && <SpeakBtn text={speakText} small={false} />}
      </div>
    </div>
  );
}

function ChoiceQ({ q, locked, onAnswer }: { q: Extract<Q, { type: "choice" }>; locked: boolean; onAnswer: (c: boolean) => void }) {
  const [sel, setSel] = useState<string | null>(null);
  return (
    <>
      <Prompt sub={q.sub} speakText={q.speak}>
        <Marked text={q.prompt} />
      </Prompt>
      <div className="grid gap-3">
        {q.options.map((o) => {
          const cls = locked ? (o === q.answer ? "good" : o === sel ? "bad" : "") : "";
          return (
            <button
              key={o}
              disabled={locked}
              className={`opt ${cls}`}
              onClick={() => {
                setSel(o);
                onAnswer(o === q.answer);
              }}
            >
              {o}
            </button>
          );
        })}
      </div>
    </>
  );
}

function TypeQ({ q, locked, onAnswer }: { q: Extract<Q, { type: "type" }>; locked: boolean; onAnswer: (c: boolean) => void }) {
  const [val, setVal] = useState("");
  const [ok, setOk] = useState<boolean | null>(null);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  const submit = () => {
    if (locked || !val.trim()) return;
    const c = q.answers.some((a) => norm(a) === norm(val));
    setOk(c);
    onAnswer(c);
  };
  const add = (ch: string) => {
    setVal((v) => v + ch);
    ref.current?.focus();
  };
  const isNum = q.numeric;
  return (
    <>
      <Prompt sub={q.sub} speakText={q.speak}>
        <span className={q.prompt.length < 5 && !q.prompt.includes("_") ? "text-6xl" : ""}>{q.prompt}</span>
      </Prompt>
      <input
        ref={ref}
        className={`input ${locked ? (ok ? "good" : "bad") : ""}`}
        value={val}
        disabled={locked}
        inputMode={isNum ? "numeric" : "text"}
        autoCapitalize="none"
        autoCorrect="off"
        autoComplete="off"
        spellCheck={false}
        aria-label={isNum ? "Odpowiedź cyframi" : "Twoja odpowiedź"}
        placeholder={isNum ? "123" : "…"}
        onChange={(e) => setVal(isNum ? e.target.value.replace(/\D/g, "") : e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !locked) {
            e.preventDefault();
            e.stopPropagation();
            submit();
          }
        }}
      />
      {!isNum && !locked && (
        <div className="mt-3 flex gap-2">
          {["ä", "ö", "ü", "ß"].map((c) => (
            <button key={c} type="button" className="tok" onClick={() => add(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
      {!locked && (
        <button className="btn btn-primary mt-5 w-full" onClick={submit} disabled={!val.trim()} aria-label="Sprawdź odpowiedź">
          <Check size={20} />
        </button>
      )}
    </>
  );
}

function BuildQ({ q, locked, onAnswer }: { q: Extract<Q, { type: "build" }>; locked: boolean; onAnswer: (c: boolean) => void }) {
  const [chosen, setChosen] = useState<number[]>([]);
  const [ok, setOk] = useState<boolean | null>(null);
  const check = () => {
    const sentence = chosen.map((i) => q.tokens[i]).join(" ");
    const c = sentence.toLowerCase() === q.answer.toLowerCase();
    setOk(c);
    onAnswer(c);
  };
  return (
    <>
      <Prompt sub="Ułóż zdanie po niemiecku" speakText={undefined}>
        <div>{q.prompt}</div>
      </Prompt>
      <div
        className="slot"
        style={ok === null ? undefined : { borderColor: ok ? "var(--good)" : "var(--bad)", borderStyle: "solid" }}
      >
        {chosen.map((i, pos) => (
          <button key={pos} className="tok pop" disabled={locked} onClick={() => setChosen(chosen.filter((_, p) => p !== pos))}>
            {q.tokens[i]}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {q.tokens.map((t, i) => (
          <button
            key={i}
            className={`tok ${chosen.includes(i) ? "ghost" : ""}`}
            disabled={locked}
            onClick={() => !chosen.includes(i) && setChosen([...chosen, i])}
          >
            {t}
          </button>
        ))}
      </div>
      {!locked && (
        <div className="mt-6 flex gap-3">
          <button className="btn" onClick={() => setChosen([])} disabled={!chosen.length} aria-label="Wyczyść">
            <RotateCcw size={18} />
          </button>
          <button className="btn btn-primary flex-1" onClick={check} disabled={chosen.length < 2} aria-label="Sprawdź zdanie">
            <Check size={20} />
          </button>
        </div>
      )}
    </>
  );
}

function MatchQ({ q, onAnswer }: { q: Extract<Q, { type: "match" }>; onAnswer: (c: boolean) => void }) {
  const [sel, setSel] = useState<string | null>(null);
  const [done, setDone] = useState<Record<string, string>>({});
  const [mistakes, setMistakes] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const doneRight = Object.values(done);
  const clickRight = (r: string) => {
    if (!sel) return;
    if (q.pairs[sel] === r) {
      const nd = { ...done, [sel]: r };
      setDone(nd);
      setSel(null);
      if (Object.keys(nd).length === q.left.length) setTimeout(() => onAnswer(mistakes === 0), 350);
    } else {
      setMistakes((m) => m + 1);
      setWrong(r);
      setTimeout(() => setWrong(null), 400);
    }
  };
  const allDone = Object.keys(done).length === q.left.length;
  return (
    <>
      <Prompt sub="Dotknij po lewej, potem po prawej">
        <div className="flex items-center justify-between gap-3">
          <span>{q.prompt}</span>
          {mistakes > 0 && (
            <span className="chip" style={{ color: "var(--bad)" }}>
              <X size={14} /> {mistakes}
            </span>
          )}
        </div>
      </Prompt>
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        <div className="grid content-start gap-3">
          {q.left.map((l) => (
            <button
              key={l}
              className={`mrow ${done[l] ? "done" : ""} ${sel === l ? "sel" : ""}`}
              disabled={!!done[l]}
              aria-pressed={sel === l}
              onClick={() => {
                setSel(l);
                speak(l);
              }}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="grid content-start gap-3">
          {q.right.map((r) => (
            <button
              key={r}
              className={`mrow ${doneRight.includes(r) ? "done" : ""} ${wrong === r ? "wrong" : ""}`}
              onClick={() => clickRight(r)}
              disabled={allDone || doneRight.includes(r)}
            >
              {r}
              <div className="muted text-xs font-bold">{q.hints[r]}</div>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

/* ───────── summary ───────── */

function Summary({ title, results, onRetry, mode }: { title: string; results: Result[]; onRetry: () => void; mode: Mode }) {
  const good = results.filter((r) => r.correct).length;
  const pct = results.length ? Math.round((good / results.length) * 100) : 0;
  const bySkill = SKILLS.map((s) => {
    const rs = results.filter((r) => r.skill === s.id);
    return { s, n: rs.length, g: rs.filter((r) => r.correct).length };
  }).filter((x) => x.n > 0);
  const missed = Array.from(new Set(results.filter((r) => !r.correct).map((r) => r.key)))
    .filter((k) => k !== "match")
    .slice(0, 6);
  const msg = pct === 100 ? "Perfekt!" : pct >= 80 ? "Świetnie!" : pct >= 50 ? "Dobra robota" : "Jeszcze raz — dasz radę";

  return (
    <>
      <Header back="/niemiecki" title={title} />
      <main className="mx-auto w-full max-w-xl px-4 pb-16 pt-8">
        <div className="card pop p-6 text-center">
          <Trophy size={40} className="mx-auto" style={{ color: "var(--c4)" }} />
          <div className="mt-2 flex justify-center">
            <Ring value={pct} size={130} color={pct >= 80 ? "var(--good)" : pct >= 50 ? "var(--c4)" : "var(--bad)"} />
          </div>
          <div className="hand mt-3 text-3xl font-black">{msg}</div>
          <div className="muted font-bold">
            {good} / {results.length}
          </div>

          {bySkill.length > 1 && (
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {bySkill.map(({ s, n, g }) => (
                <span key={s.id} className="chip" style={{ color: s.color }}>
                  <s.icon size={14} /> {g}/{n}
                </span>
              ))}
            </div>
          )}

          {missed.length > 0 && (
            <div className="card-flat mt-5 p-4 text-left" style={{ background: "var(--card2)" }}>
              <div className="mb-2 flex items-center gap-2 text-sm font-black uppercase tracking-wide" style={{ color: "var(--bad)" }}>
                <Brain size={16} /> Do powtórki
              </div>
              <div className="flex flex-wrap gap-2">
                {missed.map((k) => (
                  <span key={k} className="chip">
                    {keyLabel(k)}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 grid grid-cols-3 gap-3">
            <button className="btn btn-primary" onClick={onRetry} aria-label="Jeszcze raz">
              <RotateCcw size={20} />
            </button>
            <Link href="/coach" className="btn" aria-label="Trener nauki">
              <Brain size={20} />
            </Link>
            <Link href="/niemiecki" className="btn" aria-label="Niemiecki">
              <Home size={20} />
            </Link>
          </div>
          {mode !== "weak" && missed.length > 0 && (
            <Link href="/practice/weak" className="btn mt-4 w-full">
              Powtórz słabe punkty
            </Link>
          )}
        </div>
      </main>
    </>
  );
}
