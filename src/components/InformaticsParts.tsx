"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import {
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  Lightbulb,
  RotateCcw,
  Trophy,
  X,
} from "lucide-react";
import { BASE_INFO, parseInBase, type Base } from "@/lib/number-systems";
import { isLogicAnswerCorrect } from "@/lib/logic";

export type LessonShell = {
  id: string;
  num: number;
  title: string;
};

type ExerciseBase = { prompt: string; answer: string; hint: string };

function ExerciseShell({
  prompt,
  badge,
  expectedLabel,
  expectedHint,
  inputMode,
  check,
  solution,
  hint,
  children,
}: {
  prompt: string;
  badge?: string;
  expectedLabel: string;
  expectedHint: string;
  inputMode: "numeric" | "text";
  check: (value: string) => boolean;
  solution: ReactNode;
  hint: string;
  children?: ReactNode;
}) {
  const id = useId();
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "good" | "bad">("idle");
  const [showSolution, setShowSolution] = useState(false);
  return (
    <div className="pi-tool card pi-exercise">
      <div className="pi-exercise-head">
        <div>
          <p className="pi-eyebrow"><CircleHelp size={15} aria-hidden="true" /> Twoje zadanie</p>
          <h2>{prompt}</h2>
        </div>
        {badge && <span className="pi-badge">{badge}</span>}
      </div>
      {children}
      <form
        className="pi-exercise-form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          setStatus(check(value) ? "good" : "bad");
          if (!check(value)) setShowSolution(false);
        }}
      >
        <label className="pi-field pi-field-grow" htmlFor={`${id}-answer`}>
          <span>{expectedLabel}</span>
          <input
            id={`${id}-answer`}
            className={`input ${status === "good" ? "good" : status === "bad" ? "bad" : ""}`}
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setStatus("idle");
            }}
            autoComplete="off"
            spellCheck={false}
            inputMode={inputMode}
            aria-describedby={`${id}-status`}
            aria-invalid={status === "bad"}
          />
        </label>
        <button type="submit" className="btn btn-primary" disabled={!value.trim()}>Sprawdź</button>
      </form>
      <p id={`${id}-status`} className={`pi-feedback ${status === "good" ? "is-good" : status === "bad" ? "is-bad" : ""}`} role="status" aria-live="polite">
        {status === "idle" && expectedHint}
        {status === "good" && <><CheckCircle2 size={17} aria-hidden="true" /> Dobrze! Odpowiedź jest poprawna.</>}
        {status === "bad" && <><X size={17} aria-hidden="true" /> Jeszcze nie tak. Spróbuj ponownie albo skorzystaj z podpowiedzi.</>}
      </p>
      <details className="pi-details">
        <summary><Lightbulb size={15} aria-hidden="true" /> Podpowiedź</summary>
        <p>{hint}</p>
      </details>
      <div className="pi-solution-row">
        {showSolution ? (
          <p className="pi-solution" aria-live="polite"><strong>Rozwiązanie:</strong> {solution}</p>
        ) : (
          <button type="button" className="pi-reveal" onClick={() => setShowSolution(true)}>Pokaż rozwiązanie</button>
        )}
      </div>
    </div>
  );
}

export function NumberExercise({
  exercise,
}: {
  exercise: ExerciseBase & { input: string; from: Base; to: Base };
}) {
  const { from, to, answer } = exercise;
  const check = (value: string) => {
    const given = parseInBase(value, to);
    const wanted = parseInBase(answer, to);
    return given !== null && given === wanted;
  };
  return (
    <ExerciseShell
      prompt={exercise.prompt}
      badge={`${BASE_INFO[from].name} → ${BASE_INFO[to].name}`}
      expectedLabel={`Odpowiedź w systemie ${BASE_INFO[to].name.toLowerCase()} (baza ${to})`}
      expectedHint="Wpisz wynik bez jednostek ani indeksów. Litery szesnastkowe A–F możesz pisać wielką lub małą literą."
      inputMode={to === 16 ? "text" : "numeric"}
      check={check}
      solution={`${answer}${BASE_INFO[to].sub}${to === 10 ? ` (${answer})` : ""}`}
      hint={exercise.hint}
    />
  );
}

export function LogicExercise({ exercise }: { exercise: ExerciseBase }) {
  return (
    <ExerciseShell
      prompt={exercise.prompt}
      expectedLabel="Odpowiedź"
      expectedHint="Wpisz wynik — liczbę, jedną zmienną lub wyrażenie logiczne."
      inputMode="text"
      check={(value) => isLogicAnswerCorrect(value, exercise.answer)}
      solution={exercise.answer}
      hint={exercise.hint}
    />
  );
}

export type QuizQuestion = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

export function LessonQuiz({
  questions,
  heading,
  onPassed,
}: {
  questions: QuizQuestion[];
  heading: string;
  onPassed?: () => void;
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const answered = Object.keys(answers).length;
  const correct = questions.filter((question, index) => answers[index] === question.answer).length;
  const passed = checked && correct === questions.length;

  return (
    <section className="pi-quiz" aria-labelledby="lesson-quiz-title">
      <div className="pi-section-heading">
        <div>
          <p className="pi-eyebrow">Sprawdź się</p>
          <h2 id="lesson-quiz-title">{heading}</h2>
          <p className="muted">{questions.length} pytań. Aby zaliczyć lekcję, odpowiedz poprawnie na wszystkie.</p>
        </div>
        <span className="pi-badge"><Trophy size={15} aria-hidden="true" /> {correct}/{questions.length}</span>
      </div>
      <form
        className="pi-quiz-form"
        onSubmit={(event) => {
          event.preventDefault();
          setChecked(true);
          if (questions.every((question, index) => answers[index] === question.answer)) onPassed?.();
        }}
      >
        {questions.map((question, index) => (
          <fieldset key={`${index}-${question.prompt}`} className="pi-question card">
            <legend>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {question.prompt}
            </legend>
            <div className="pi-options">
              {question.options.map((option, optionIndex) => {
                const state = !checked
                  ? answers[index] === optionIndex ? "is-selected" : ""
                  : optionIndex === question.answer
                    ? "is-correct"
                    : answers[index] === optionIndex
                      ? "is-wrong"
                      : "";
                return (
                  <label key={option} className={`pi-option ${state}`}>
                    <input
                      type="radio"
                      name={`pi-question-${index}`}
                      value={optionIndex}
                      checked={answers[index] === optionIndex}
                      onChange={() => setAnswers((previous) => ({ ...previous, [index]: optionIndex }))}
                      disabled={checked}
                    />
                    <span>{option}</span>
                    {checked && optionIndex === question.answer && <strong>Poprawna</strong>}
                  </label>
                );
              })}
            </div>
            {checked && (
              <p className="pi-explanation">
                <strong>{answers[index] === question.answer ? "Dobrze. " : "Sprawdź: "}</strong>
                {question.explanation}
              </p>
            )}
          </fieldset>
        ))}
        <div className="pi-quiz-footer">
          <div aria-live="polite">
            {checked ? (
              <>
                <strong>Wynik: {correct}/{questions.length}{passed ? " — lekcja zaliczona!" : ""}</strong>
                <p>{passed ? "Świetna robota. Możesz przejść do następnej lekcji." : "Przeczytaj wyjaśnienia i spróbuj jeszcze raz — zaliczenie wymaga kompletu punktów."}</p>
              </>
            ) : (
              <>
                <strong>Odpowiedzi: {answered}/{questions.length}</strong>
                <p>Zaznacz jedną odpowiedź w każdym pytaniu.</p>
              </>
            )}
          </div>
          {checked ? (
            <button
              type="button"
              className="btn"
              onClick={() => {
                setAnswers({});
                setChecked(false);
              }}
            >
              <RotateCcw size={17} /> Spróbuj ponownie
            </button>
          ) : (
            <button type="submit" className="btn btn-primary" disabled={answered !== questions.length}>
              Sprawdź odpowiedzi <ArrowRight size={17} />
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export function ChapterFooter({
  base,
  next,
  prev,
  completed,
}: {
  base: string;
  next?: LessonShell;
  prev?: LessonShell;
  completed: boolean;
}) {
  return (
    <nav className="pi-lesson-footer" aria-label="Nawigacja między lekcjami">
      <Link href={base} className="btn btn-ghost"><ArrowRight size={17} style={{ transform: "rotate(180deg)" }} /> Wszystkie lekcje</Link>
      <div className="pi-footer-links">
        {prev && <Link href={`${base}/${prev.id}`} className="btn">← {prev.title}</Link>}
        {next && (
          <Link href={`${base}/${next.id}`} className="btn btn-primary">
            {completed ? "Następna lekcja" : "Dalej"}: {next.title} <ArrowRight size={17} />
          </Link>
        )}
      </div>
    </nav>
  );
}
