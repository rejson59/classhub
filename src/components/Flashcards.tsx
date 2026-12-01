"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Maximize2, Minimize2, RotateCcw, Sparkles, Volume2 } from "lucide-react";
import { generateFor, shuffle, type Q, type SkillQuizId } from "@/lib/exercises";
import { fetchProgress, saveAttempts, speak } from "@/lib/client";
import type { SkillId } from "@/lib/skills";
import { Header, Marked } from "@/components/ui";

type Card = {
  key: string;
  front: string;
  back: string;
  hint?: string;
  detail?: string;
  speak?: string;
  round?: number;
};

const QUESTION_WORDS: Card[] = [
  { key: "q:wo", front: "Wo?", back: "gdzie?", speak: "Wo?" },
  { key: "q:wie", front: "Wie?", back: "jak?", speak: "Wie?" },
  { key: "q:was", front: "Was?", back: "co?", speak: "Was?" },
  { key: "q:woher", front: "Woher?", back: "skąd?", speak: "Woher?" },
  { key: "q:wer", front: "Wer?", back: "kto?", speak: "Wer?" },
  { key: "q:wiealt", front: "Wie alt?", back: "ile lat?", speak: "Wie alt?" },
];

const ABOUT_YOU: Card[] = [
  { key: "o:name", front: "Jak powiedzieć: „Nazywam się…”?", back: "Ich heiße …", speak: "Ich heiße" },
  { key: "o:age", front: "Jak powiedzieć, ile masz lat?", back: "Ich bin … Jahre alt.", speak: "Ich bin Jahre alt" },
  { key: "o:from", front: "Jak powiedzieć: „Pochodzę z…”?", back: "Ich komme aus …", speak: "Ich komme aus" },
  { key: "o:live", front: "Jak powiedzieć: „Mieszkam w…”?", back: "Ich wohne in …", speak: "Ich wohne in" },
  { key: "o:job", front: "Jak powiedzieć: „Jestem uczniem / uczennicą”?", back: "Ich bin Schüler / Schülerin.", speak: "Ich bin Schüler. Ich bin Schülerin." },
  { key: "o:hobby", front: "Jak powiedzieć: „Lubię…”?", back: "Ich mag …", speak: "Ich mag" },
  { key: "o:activity", front: "Jak powiedzieć: „Gram na gitarze”?", back: "Ich spiele Gitarre.", speak: "Ich spiele Gitarre" },
  { key: "o:example", front: "Ułóż krótkie zdanie o swoim pochodzeniu i miejscu zamieszkania.", back: "Ich komme aus Polen und ich wohne in Krakau.", detail: "Podmień kraj i miasto na swoje.", speak: "Ich komme aus Polen und ich wohne in Krakau." },
];

function convertQuestion(question: Q): Card[] {
  if (question.type === "match") {
    return Object.entries(question.pairs).map(([value, category]) => ({
      key: `${question.key}:${value}`,
      front: value,
      back: category,
      hint: "Do jakiej kategorii należy?",
      detail: question.hints[category],
      speak: `${value}. ${category}`,
    }));
  }
  if (question.type === "type") {
    return [{ key: question.key, front: question.prompt, back: question.shown, hint: question.sub, detail: question.explain, speak: question.speak }];
  }
  if (question.type === "build") {
    return [{ key: question.key, front: question.prompt, back: question.answer, hint: question.sub, speak: question.speak }];
  }
  return [{ key: question.key, front: question.prompt, back: question.answer, hint: question.sub, detail: question.explain, speak: question.speak }];
}

function makeDeck(skill: SkillId, weak: string[] = []): Card[] {
  if (skill === "pytania") return shuffle(QUESTION_WORDS);
  if (skill === "opis") return shuffle(ABOUT_YOU);
  return generateFor(skill as SkillQuizId, 20, weak).flatMap(convertQuestion);
}

export default function Flashcards({ skill }: { skill: SkillId }) {
  const [deck, setDeck] = useState<Card[]>([]);
  const [position, setPosition] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [known, setKnown] = useState(0);
  const [repeated, setRepeated] = useState(0);
  const [loading, setLoading] = useState(true);
  const [round, setRound] = useState(0);
  const [questionDirection, setQuestionDirection] = useState<"de-pl" | "pl-de">("de-pl");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const fullscreenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(document.fullscreenElement === fullscreenRef.current);
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement === fullscreenRef.current) {
        await document.exitFullscreen();
      } else {
        await fullscreenRef.current?.requestFullscreen();
      }
    } catch {
      // Fullscreen may be unavailable or denied by the browser.
    }
  }

  useEffect(() => {
    let active = true;
    void (async () => {
      const progress = await fetchProgress();
      const nextDeck = makeDeck(skill, progress?.skills[skill]?.weak ?? []);
      if (!active) return;
      setDeck(nextDeck);
      setPosition(0);
      setRevealed(false);
      setKnown(0);
      setRepeated(0);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [skill, round]);

  const current = deck[position];
  const reverseQuestionCard = skill === "pytania" && questionDirection === "pl-de";
  const currentFront = current && reverseQuestionCard ? current.back : current?.front;
  const currentBack = current && reverseQuestionCard ? current.front : current?.back;
  const complete = !loading && deck.length > 0 && position >= deck.length;
  const percent = deck.length ? Math.round((position / deck.length) * 100) : 0;

  function moveTo(next: number) {
    setPosition(Math.max(0, Math.min(deck.length, next)));
    setRevealed(false);
  }

  function rate(correct: boolean) {
    if (!current) return;
    saveAttempts([{ skill, key: current.key, correct }]);
    if (correct) {
      setKnown((value) => value + 1);
    } else {
      setRepeated((value) => value + 1);
      if ((current.round ?? 0) < 2) {
        setDeck((items) => [...items, { ...current, round: (current.round ?? 0) + 1 }]);
      }
    }
    moveTo(position + 1);
  }

  return (
    <div ref={fullscreenRef} className="flashcards-fullscreen-shell">
      <Header
        back={`/learn/${skill}`}
        title="Fiszki"
        right={(
          <button
            type="button"
            className="icon-btn"
            onClick={() => void toggleFullscreen()}
            aria-label={isFullscreen ? "Wyłącz pełny ekran" : "Włącz pełny ekran"}
            title={isFullscreen ? "Wyłącz pełny ekran" : "Włącz pełny ekran"}
          >
            {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
          </button>
        )}
      />
      <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-6">
        <div className="mb-5">
          <div className="chip mb-3"><Sparkles size={15} /> spokojna powtórka</div>
          <h1 className="hand text-4xl font-black">Najpierw przypomnij sobie.</h1>
          <p className="muted mt-2 font-semibold">Zobacz hasło, pomyśl o odpowiedzi, a potem odkryj drugą stronę. Bez presji testu.</p>
        </div>

        {loading && <div className="card p-10 text-center font-bold">Układam zestaw…</div>}

        {!loading && current && (
          <>
            {skill === "pytania" && (
              <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Kierunek fiszek">
                <span className="muted mr-1 text-sm font-bold">Kierunek:</span>
                <button
                  type="button"
                  className={`btn !px-3 !py-2 text-sm ${questionDirection === "de-pl" ? "btn-primary" : ""}`}
                  aria-pressed={questionDirection === "de-pl"}
                  onClick={() => { setQuestionDirection("de-pl"); setRevealed(false); }}
                >
                  Niemiecki → polski
                </button>
                <button
                  type="button"
                  className={`btn !px-3 !py-2 text-sm ${questionDirection === "pl-de" ? "btn-primary" : ""}`}
                  aria-pressed={questionDirection === "pl-de"}
                  onClick={() => { setQuestionDirection("pl-de"); setRevealed(false); }}
                >
                  Polski → niemiecki
                </button>
              </div>
            )}
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="muted text-sm font-black">KARTA {position + 1} / {deck.length}</span>
              <span className="muted text-sm font-bold">Umiem: {known} · Powtórki: {repeated}</span>
            </div>
            <div className="mb-5 h-2 overflow-hidden rounded-full" style={{ background: "var(--card2)" }}>
              <div className="h-full rounded-full transition-all" style={{ width: `${percent}%`, background: "var(--accent)" }} />
            </div>

            <button
              type="button"
              className={`flashcard-stage ${revealed ? "is-revealed" : ""}`}
              onClick={() => setRevealed((value) => !value)}
              aria-label={revealed ? "Ukryj odpowiedź" : "Pokaż odpowiedź"}
            >
              <span className="flashcard-face flashcard-front" aria-hidden={revealed}>
                <span className="flashcard-label">PRZYPOMNIJ SOBIE</span>
                {current.hint && <span className="flashcard-hint">{current.hint}</span>}
                <span className="flashcard-text"><Marked text={currentFront ?? ""} /></span>
                <span className="flashcard-tap">Kliknij, aby sprawdzić odpowiedź</span>
              </span>
              <span className="flashcard-face flashcard-back" aria-hidden={!revealed}>
                <span className="flashcard-label">ODPOWIEDŹ</span>
                <span className="flashcard-text">{currentBack}</span>
                {current.detail && <span className="flashcard-detail">{current.detail}</span>}
                <span className="flashcard-tap">Kliknij, aby wrócić do hasła</span>
              </span>
            </button>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                <button type="button" className="icon-btn" onClick={() => moveTo(position - 1)} disabled={position === 0} aria-label="Poprzednia karta">
                  <ArrowLeft size={19} />
                </button>
                {current.speak && (
                  <button type="button" className="icon-btn" onClick={() => current.speak && speak(current.speak)} aria-label="Odsłuchaj odpowiedź">
                    <Volume2 size={19} />
                  </button>
                )}
                <button type="button" className="icon-btn" onClick={() => moveTo(position + 1)} aria-label="Pomiń kartę">
                  <ArrowRight size={19} />
                </button>
              </div>
              {revealed ? (
                <div className="flex flex-1 justify-end gap-2 sm:flex-none">
                  <button type="button" className="btn flex-1 !px-3 sm:flex-none" onClick={() => rate(false)}>
                    <RotateCcw size={17} /> Powtórz
                  </button>
                  <button type="button" className="btn btn-primary flex-1 !px-3 sm:flex-none" onClick={() => rate(true)}>
                    <Check size={17} /> Umiem
                  </button>
                </div>
              ) : (
                <button type="button" className="btn btn-primary" onClick={() => setRevealed(true)}>Pokaż odpowiedź</button>
              )}
            </div>
          </>
        )}

        {complete && (
          <section className="card rise p-6 text-center sm:p-9">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full" style={{ background: "var(--card2)", color: "var(--accent)" }}><Check size={28} /></div>
            <h2 className="hand text-3xl font-black">Zestaw gotowy.</h2>
            <p className="muted mt-2 font-semibold">Umiem: {known} · Do powtórki: {repeated}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" className="btn" onClick={() => setRound((value) => value + 1)}><RotateCcw size={17} /> Nowy zestaw</button>
              <Link href={`/learn/${skill}`} className="btn">Wróć do nauki</Link>
              {skill !== "opis" && <Link href={`/practice/${skill}`} className="btn btn-primary">Sprawdź wiedzę</Link>}
            </div>
          </section>
        )}

        {!loading && deck.length === 0 && <div className="card p-8 text-center font-bold">Nie udało się przygotować fiszek. Odśwież stronę i spróbuj ponownie.</div>}
      </main>
    </div>
  );
}
