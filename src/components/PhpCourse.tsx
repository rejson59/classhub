"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Lightbulb,
  RotateCcw,
  TriangleAlert,
} from "lucide-react";
import {
  PHP_LESSONS,
  PHP_MATERIALS,
  PHP_MINUTES,
  PHP_PROGRESS_KEY,
  PHP_QUESTION_COUNT,
  PHP_TASK_COUNT,
  type PhpLesson,
} from "@/lib/php-course";
import { buildTrace } from "@/lib/php-trace";
import { Bar, Header } from "./ui";
import {
  PhpCodeExample as CodeBlock,
  PhpEditorLink,
  PhpOnlineGuide,
} from "./PhpOnlineEditor";

const STORAGE_KEY = PHP_PROGRESS_KEY;
function usePhpProgress() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    const read = () => {
      try {
        const data: unknown = JSON.parse(
          localStorage.getItem(STORAGE_KEY) || "[]",
        );
        setCompleted(
          Array.isArray(data)
            ? [
                ...new Set(
                  data.filter(
                    (id): id is string =>
                      typeof id === "string" &&
                      PHP_LESSONS.some((l) => l.id === id),
                  ),
                ),
              ]
            : [],
        );
      } catch {
        setStorageError(true);
      }
      setReady(true);
    };
    const frame = requestAnimationFrame(read);
    window.addEventListener("storage", read);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", read);
    };
  }, []);
  function complete(id: string) {
    const next = [...new Set([...completed, id])];
    setCompleted(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setStorageError(true);
    }
  }
  return { completed, ready, complete, storageError };
}

function Output({ text }: { text: string }) {
  return (
    <div
      className="php-output my-4 rounded-2xl border-2 p-4"
      style={{ borderColor: "var(--grid)", background: "var(--card2)" }}
    >
      <p className="muted mb-2 text-xs font-black uppercase tracking-wider">
        Wynik
      </p>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words font-mono text-sm leading-7">
        {text}
      </pre>
    </div>
  );
}
function StorageNotice({ error }: { error: boolean }) {
  return (
    <p className="muted text-sm leading-relaxed">
      {error
        ? "Przeglądarka blokuje zapis. Postęp jest dostępny tylko do odświeżenia tej strony."
        : "Postęp PHP zapisuje się w tej przeglądarce, niezależnie od konta. Nie jest synchronizowany między urządzeniami."}
    </p>
  );
}

export function PhpCourseHome() {
  const { completed, ready, storageError } = usePhpProgress();
  const next =
    PHP_LESSONS.find((l) => !completed.includes(l.id)) ?? PHP_LESSONS[0];
  return (
    <>
      <Header back="/" title="Kurs PHP" />
      <main className="php-course-page mx-auto max-w-5xl px-4 pb-16 pt-8">
        <section className="card php-course-hero overflow-hidden p-6 md:p-9">
          <div className="chip mb-4">
            <Code2 size={16} /> Programowanie · materiały z Twoich lekcji
          </div>
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <h1 className="hand text-4xl font-black sm:text-5xl">
                PHP od zera.
                <br />
                <span style={{ color: "var(--accent)" }}>
                  Krok po kroku do pętli.
                </span>
              </h1>
              <p className="muted mt-4 max-w-xl text-lg leading-relaxed">
                Zakres zgodny z Twoimi lekcjami, a ćwiczenia autorskie i w
                całości na stronie. Od echo, print i var_dump() po rabaty, pętle
                i własne małe projekty.
              </p>
            </div>
            <div
              aria-hidden="true"
              className="php-code hidden rotate-3 rounded-2xl border-2 border-current p-7 font-mono text-lg leading-9 md:block"
            >
              <span className="text-emerald-300">&lt;?php</span>
              <br />
              $start = &quot;od zera&quot;;
              <br />
              echo &quot;Dasz radę!&quot;;
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
            <span className="chip">
              <BookOpen size={15} /> {PHP_LESSONS.length} lekcji
            </span>
            <span className="chip">
              <Clock size={15} /> ok. {PHP_MINUTES} min
            </span>
            <span className="chip">
              {PHP_QUESTION_COUNT} pytań + {PHP_TASK_COUNT} zadań
            </span>
          </div>
        </section>
        <section className="card mt-6 p-5" aria-label="Postęp kursu">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-black">
              {ready
                ? `${completed.length} z ${PHP_LESSONS.length} lekcji zaliczonych`
                : "Wczytywanie postępu…"}
            </h2>
            <span className="font-black" style={{ color: "var(--accent)" }}>
              {Math.round((completed.length / PHP_LESSONS.length) * 100)}%
            </span>
          </div>
          <Bar value={(completed.length / PHP_LESSONS.length) * 100} />
          <p className="muted mt-3 text-sm leading-7">
            To nowa wersja kursu zgodna z materiałami. Poprzednie zaliczenia nie
            oznaczają zaliczenia zmienionych lekcji — ta wersja ma osobny zapis
            postępu.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-xl">
              <StorageNotice error={storageError} />
            </div>
            <Link href={`/php/${next.id}`} className="btn btn-primary">
              {completed.length === PHP_LESSONS.length
                ? "Powtórz kurs"
                : completed.length
                  ? "Kontynuuj naukę"
                  : "Zacznij pierwszą lekcję"}
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
        <div className="mt-6">
          <PhpOnlineGuide />
        </div>
        <div className="mb-5 mt-9">
          <h2 className="text-2xl font-black">Twoja ścieżka nauki</h2>
          <p className="muted mt-2">
            Ucz się po kolei albo wróć do wybranego tematu. Wszystkie lekcje są
            dostępne od razu.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {PHP_LESSONS.map((l, i) => (
            <Link
              key={l.id}
              href={`/php/${l.id}`}
              className="card php-lesson-link flex items-start gap-4 p-5"
            >
              <span
                className="php-step shrink-0"
                style={
                  completed.includes(l.id)
                    ? {
                        background: "var(--accent)",
                        color: "var(--accent-ink)",
                      }
                    : {}
                }
              >
                {completed.includes(l.id) ? (
                  <Check size={22} aria-label="Zaliczona" />
                ) : (
                  String(i + 1).padStart(2, "0")
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="muted text-xs font-bold uppercase tracking-wider">
                  {l.minutes} min ·{" "}
                  {completed.includes(l.id)
                    ? "Zaliczona"
                    : "Lekcja + ćwiczenia"}
                </p>
                <h3 className="mt-1 text-lg font-black">{l.title}</h3>
                <p className="muted mt-1 text-sm leading-relaxed">{l.short}</p>
              </div>
              <ArrowRight size={18} className="mt-3 shrink-0" />
            </Link>
          ))}
        </div>
        <section className="card mt-6 p-5" aria-labelledby="materials-title">
          <h2 id="materials-title" className="text-xl font-black">
            Na podstawie Twoich materiałów
          </h2>
          <p className="muted mt-2 leading-7">
            Materiały szkolne wyznaczają zakres tematów. Wszystkie 24 zadania w
            kursie są autorskie: mają własne dane i pełne wymagania na stronie.
            Nie musisz otwierać żadnego dokumentu. Rozwiązania odsłaniasz na
            żądanie; quizy są pomocą do nauki, a nie szkolną oceną.
          </p>
          <details className="php-details mt-4">
            <summary>Zakres wszystkich {PHP_MATERIALS.length} plików</summary>
            <ul className="mt-3 space-y-3">
              {PHP_MATERIALS.map((material) => (
                <li key={material.file}>
                  <p className="break-words font-bold">{material.file}</p>
                  <p className="muted text-sm leading-7">{material.scope}</p>
                </li>
              ))}
            </ul>
          </details>
        </section>
        <aside className="card mt-6 p-5">
          <h2 className="flex items-center gap-2 font-black">
            <Lightbulb size={20} /> Jak korzystać z kursu?
          </h2>
          <p className="muted mt-2 leading-relaxed">
            Przeczytaj wyjaśnienie, przewidź wynik przykładu, a potem przepisz
            kod do edytora W3Schools Tryit i kliknij Run. Zmień dane i zobacz,
            co się stanie. Spróbuj zadania samodzielnie, zanim odsłonisz
            rozwiązanie. Aby zaliczyć lekcję, rozwiąż quiz bez błędów i
            potwierdź wykonanie zadania.
          </p>
        </aside>
      </main>
    </>
  );
}

export function PhpLessonView({ lesson }: { lesson: PhpLesson }) {
  const { completed, ready, complete, storageError } = usePhpProgress();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [taskDone, setTaskDone] = useState(false);
  const index = PHP_LESSONS.findIndex((l) => l.id === lesson.id);
  const next = PHP_LESSONS[index + 1];
  const prev = PHP_LESSONS[index - 1];
  const score = lesson.questions.filter(
    (q, i) => answers[i] === q.answer,
  ).length;
  const passed = checked && score === lesson.questions.length;
  const done = completed.includes(lesson.id);
  return (
    <>
      <Header back="/php" title="PHP od zera" />
      <main className="php-lesson-page mx-auto max-w-5xl px-4 pb-16 pt-7">
        <Link
          href="/php"
          className="muted inline-flex items-center gap-2 text-sm font-bold"
        >
          <ArrowLeft size={16} /> Wszystkie lekcje
        </Link>
        <div className="mb-7 mt-5">
          <p
            className="mb-2 text-sm font-black uppercase tracking-wider"
            style={{ color: "var(--accent)" }}
          >
            Lekcja {index + 1} / {PHP_LESSONS.length} · {lesson.minutes} min
            {done ? " · Zaliczona ✓" : ""}
          </p>
          <h1 className="hand text-4xl font-black sm:text-5xl">
            {lesson.title}
          </h1>
          <p className="muted mt-3 text-lg">{lesson.short}</p>
        </div>
        <nav className="php-lesson-jump" aria-label="Przejdź do części lekcji">
          <a href="#nauka">Materiał</a>
          <a href="#zadanie">Zadanie</a>
          <a href="#quiz">Quiz</a>
        </nav>
        <div className="grid items-start gap-7 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="card p-4 lg:sticky lg:top-5">
            <details>
              <summary className="cursor-pointer text-sm font-black uppercase tracking-wide">Plan kursu · wybierz lekcję</summary>
              <nav aria-label="Spis lekcji PHP" className="mt-3">
              <ol className="grid gap-1">
                {PHP_LESSONS.map((l, i) => (
                  <li key={l.id}>
                    <Link
                      href={`/php/${l.id}`}
                      aria-current={l.id === lesson.id ? "page" : undefined}
                      className={`php-sidebar-link flex items-start gap-2 rounded-xl px-2 py-2 text-sm font-semibold ${l.id === lesson.id ? "is-current" : ""}`}
                    >
                      <span className="shrink-0">
                        {completed.includes(l.id) ? "✓" : `${i + 1}.`}
                      </span>
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ol>
              </nav>
            </details>
          </aside>
          <div className="min-w-0 space-y-5">
            <section className="card p-5" aria-label="Materiały do tej lekcji">
              <h2 className="font-black">Z Twoich materiałów</h2>
              <ul className="muted mt-2 list-disc space-y-1 pl-5 text-sm leading-7">
                {lesson.sources.map((source) => (
                  <li className="break-words" key={source}>
                    {source}
                  </li>
                ))}
              </ul>
              <p className="muted mt-3 text-sm leading-7">
                Przykłady są objaśnione i ułożone do nauki. Pokazujemy wynik w
                przeglądarce, nie surowy HTML; układ diagnostyki zachowujemy
                przez &lt;pre&gt;.
              </p>
            </section>
            <PhpOnlineGuide />
            <section className="card p-5 sm:p-6">
              <h2 className="mb-3 text-lg font-black">
                Po tej lekcji potrafisz
              </h2>
              <ul className="space-y-2">
                {lesson.goals.map((goal) => (
                  <li key={goal} className="flex items-start gap-2">
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0"
                      style={{ color: "var(--accent)" }}
                    />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </section>
            {lesson.sections.map((section, i) => (
              <section key={section.title} id={i === 0 ? "nauka" : undefined} className="card p-4 sm:p-6">
                <h2 className="text-xl font-black">
                  <span className="mr-2" style={{ color: "var(--accent)" }}>
                    {i + 1}.
                  </span>
                  {section.title}
                </h2>
                <p className="mt-3 leading-8">{section.text}</p>
                {section.code && <CodeBlock code={section.code} />}
                {section.output !== undefined && (
                  <Output text={section.output} />
                )}
                {section.explanation && (
                  <p
                    className="muted border-l-4 pl-4 text-sm leading-7"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    {section.explanation}
                  </p>
                )}
              </section>
            ))}
            {["petla-for", "petla-while", "do-while"].includes(lesson.id) && (
              <LoopTracer />
            )}
            <aside className="card p-5" style={{ background: "var(--card2)" }}>
              <h2 className="flex items-center gap-2 font-black">
                <TriangleAlert size={20} style={{ color: "var(--c4)" }} /> Uwaga
                na częsty błąd
              </h2>
              <p className="mt-3 leading-7">{lesson.mistake}</p>
            </aside>
            <section id="zadanie" className="card p-4 sm:p-6">
              <span className="chip mb-3">
                Autorskie ćwiczenie · teraz Twoja kolej
              </span>
              <h2 className="text-xl font-black">Zadanie praktyczne</h2>
              <h3 className="mt-3 text-lg font-black">{lesson.task.title}</h3>
              <p className="mt-3 leading-8">{lesson.task.prompt}</p>
              <ol className="mt-4 list-decimal space-y-3 pl-6 leading-8">
                {lesson.task.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className="muted mt-2 text-sm">
                Wykonaj je w edytorze W3Schools Tryit — bez instalacji. ClassHub
                nie uruchamia wpisanego kodu.
              </p>
              <div className="mt-3">
                <PhpEditorLink />
              </div>
              <details className="php-details mt-4">
                <summary>Potrzebuję podpowiedzi</summary>
                <p className="mt-3 leading-7">{lesson.task.hint}</p>
              </details>
              <details className="php-details mt-3">
                <summary>Pokaż rozwiązanie i porównaj</summary>
                <CodeBlock code={lesson.task.solution} />
                <Output text={lesson.task.output} />
              </details>
              <label
                className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4"
                style={{ borderColor: "var(--grid)" }}
              >
                <input
                  className="mt-1 h-5 w-5 shrink-0 accent-green-600"
                  type="checkbox"
                  checked={taskDone}
                  onChange={(e) => setTaskDone(e.target.checked)}
                />
                <span className="font-semibold">
                  Wykonałem/am zadanie i rozumiem rozwiązanie.
                </span>
              </label>
            </section>
            {lesson.workshops && (
              <section
                className="card p-5 sm:p-6"
                aria-labelledby="workshops-title"
              >
                <h2 id="workshops-title" className="text-xl font-black">
                  Dodatkowe autorskie ćwiczenia
                </h2>
                <p className="muted mt-2 text-sm leading-7">
                  Dodatkowe zadania do samodzielnej praktyki — nie są wymagane
                  do przycisku zaliczenia lekcji. Spróbuj przed otwarciem
                  rozwiązania.
                </p>
                <div className="mt-5 space-y-5">
                  {lesson.workshops.map((workshop) => (
                    <article
                      key={workshop.title}
                      className="rounded-2xl border-2 p-4"
                      style={{ borderColor: "var(--grid)" }}
                    >
                      <p className="muted break-words text-xs font-bold">
                        Ćwiczysz: {workshop.focus}
                      </p>
                      <h3 className="mt-2 text-lg font-black">
                        {workshop.title}
                      </h3>
                      <p className="mt-3 leading-8">{workshop.prompt}</p>
                      <ol className="mt-4 list-decimal space-y-3 pl-6 leading-8">
                        {workshop.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                      <div className="mt-3">
                        <PhpEditorLink />
                      </div>
                      <details className="php-details mt-3">
                        <summary>Podpowiedź</summary>
                        <p className="mt-3 leading-7">{workshop.hint}</p>
                      </details>
                      <details className="php-details mt-3">
                        <summary>Pokaż rozwiązanie i wynik</summary>
                        <CodeBlock code={workshop.solution} />
                        <Output text={workshop.output} />
                      </details>
                    </article>
                  ))}
                </div>
              </section>
            )}
            <section id="quiz" className="card p-4 sm:p-6" aria-labelledby="quiz-title">
              <h2 id="quiz-title" className="text-xl font-black">
                Sprawdź, czy rozumiesz
              </h2>
              <p className="muted mt-2">
                Wybierz odpowiedź w każdym pytaniu, a potem sprawdź wynik.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setChecked(true);
                }}
                className="mt-5 space-y-6"
              >
                {lesson.questions.map((q, i) => (
                  <fieldset key={i} className="min-w-0">
                    <legend className="font-black leading-7">
                      {i + 1}. {q.prompt}
                    </legend>
                    {q.code && (
                      <CodeBlock
                        runnable={false}
                        code={q.code}
                        label="Przewidź wynik · fragment PHP"
                      />
                    )}
                    <div className="mt-3 grid gap-2">
                      {q.options.map((option, j) => (
                        <label
                          key={option}
                          className={`php-answer flex cursor-pointer items-center gap-3 rounded-xl border-2 p-3 ${checked && j === q.answer ? "is-correct" : checked && answers[i] === j ? "is-wrong" : ""}`}
                        >
                          <input
                            type="radio"
                            name={`question-${i}`}
                            value={j}
                            required
                            disabled={checked}
                            checked={answers[i] === j}
                            onChange={() => setAnswers({ ...answers, [i]: j })}
                            className="h-4 w-4 shrink-0 accent-green-600"
                          />
                          <span className="min-w-0 break-words font-mono text-sm">
                            {option}
                          </span>
                          {checked && j === q.answer && (
                            <Check
                              size={18}
                              className="ml-auto shrink-0"
                              aria-label="Poprawna odpowiedź"
                            />
                          )}
                        </label>
                      ))}
                    </div>
                    {checked && (
                      <p className="mt-3 text-sm leading-7">
                        <strong>
                          {answers[i] === q.answer
                            ? "Dobrze! "
                            : "Jeszcze nie. "}
                        </strong>
                        {q.explanation}
                      </p>
                    )}
                  </fieldset>
                ))}
                <div aria-live="polite">
                  {checked && (
                    <p className="mb-4 font-black">
                      Wynik: {score}/{lesson.questions.length}.{" "}
                      {passed
                        ? "Świetnie — quiz zaliczony!"
                        : "Przeczytaj wyjaśnienia i spróbuj ponownie."}
                    </p>
                  )}
                </div>
                {!checked ? (
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={
                      Object.keys(answers).length !== lesson.questions.length
                    }
                  >
                    Sprawdź odpowiedzi
                    <Check size={18} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      setAnswers({});
                      setChecked(false);
                    }}
                  >
                    <RotateCcw size={18} /> Spróbuj ponownie
                  </button>
                )}
              </form>
            </section>
            <section className="card p-5" aria-label="Zaliczenie lekcji">
              <div aria-live="polite">
                {done ? (
                  <h2 className="mb-3 flex items-center gap-2 text-lg font-black">
                    <CheckCircle2
                      size={22}
                      style={{ color: "var(--accent)" }}
                    />{" "}
                    Lekcja zaliczona!
                  </h2>
                ) : (
                  <>
                    <h2 className="text-lg font-black">
                      Gotowe na następny krok?
                    </h2>
                    <p className="muted mb-4 mt-2">
                      Do zaliczenia potrzebujesz {lesson.questions.length}/
                      {lesson.questions.length} w quizie i potwierdzenia
                      zadania.
                    </p>
                  </>
                )}
              </div>
              {!done && (
                <button
                  type="button"
                  className="btn btn-primary mb-4"
                  disabled={!ready || !passed || !taskDone}
                  onClick={() => complete(lesson.id)}
                >
                  <CheckCircle2 size={18} /> Zapisz zaliczenie lekcji
                </button>
              )}
              <StorageNotice error={storageError} />
              {done && !next && (
                <p className="mt-4 font-bold">
                  Brawo! To koniec kursu podstaw. Wróć do spisu, by powtórzyć
                  tematy lub dokończyć pozostałe lekcje.
                </p>
              )}
            </section>
            <nav
              className="flex flex-wrap justify-between gap-3 pt-3"
              aria-label="Nawigacja pomiędzy lekcjami"
            >
              {prev ? (
                <Link href={`/php/${prev.id}`} className="btn">
                  <ArrowLeft size={17} /> Poprzednia
                </Link>
              ) : (
                <Link href="/php" className="btn">
                  Spis lekcji
                </Link>
              )}
              {next ? (
                <Link href={`/php/${next.id}`} className="btn btn-primary">
                  Następna lekcja
                  <ArrowRight size={17} />
                </Link>
              ) : (
                <Link href="/php" className="btn btn-primary">
                  Podsumowanie kursu
                  <ArrowRight size={17} />
                </Link>
              )}
            </nav>
          </div>
        </div>
      </main>
    </>
  );
}

function LoopTracer() {
  const [kind, setKind] = useState("for");
  const [start, setStart] = useState(1);
  const [end, setEnd] = useState(3);
  const [step, setStep] = useState(0);
  const rows = buildTrace(kind, start, end);
  const row = step > 0 ? rows[step - 1] : undefined;
  const code =
    kind === "for"
      ? `for ($i = ${start}; $i <= ${end}; $i++) {\n    echo $i . " ";\n}`
      : kind === "while"
        ? `$i = ${start};\nwhile ($i <= ${end}) {\n    echo $i . " ";\n    $i++;\n}`
        : `$i = ${start};\ndo {\n    echo $i . " ";\n    $i++;\n} while ($i <= ${end});`;
  return (
    <section className="card p-5 sm:p-6">
      <span className="chip mb-3">Interaktywnie</span>
      <h2 className="text-xl font-black">Zobacz pętlę krok po kroku</h2>
      <p className="muted mt-2 leading-7">
        To symulacja poniższego przykładu (nie interpreter PHP). Jeden krok
        pokazuje test i obrót; w do...while test następuje po bloku. Ustaw start
        większy od końca i porównaj pętle.
      </p>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          {
            label: "Pętla",
            value: kind,
            change: (value: string) => setKind(value),
            options: ["for", "while", "do"],
          },
          {
            label: "Start",
            value: String(start),
            change: (value: string) => setStart(Number(value)),
            options: ["1", "3", "5"],
          },
          {
            label: "Koniec",
            value: String(end),
            change: (value: string) => setEnd(Number(value)),
            options: ["3", "5"],
          },
        ].map((field) => (
          <label key={field.label} className="text-sm font-bold">
            {field.label}
            <select
              aria-label={field.label}
              className="php-select mt-2 w-full rounded-xl border-2 p-2"
              value={field.value}
              onChange={(e) => {
                field.change(e.target.value);
                setStep(0);
              }}
            >
              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option === "do" ? "do…while" : option}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <CodeBlock code={code} label="Śledzony fragment PHP" runnable={false} />
      <div
        aria-live="polite"
        className="rounded-xl p-4"
        style={{ background: "var(--card2)" }}
      >
        <p className="font-black">
          {row
            ? `Krok ${step}/${rows.length} · i na początku kroku: ${row.value}`
            : `Start: ustaw i = ${start}`}
        </p>
        <p className="mt-2 text-sm leading-7">
          {row
            ? row.note
            : "Jeszcze nie wykonano bloku. Kliknij „Następny krok”."}
        </p>
        {row && (
          <p className="mt-2 text-sm font-bold">
            Wynik testu warunku: {row.condition ? "true" : "false"}
            {step === rows.length ? " · Pętla zakończona" : ""}
          </p>
        )}
        <Output text={row?.output || "(brak wyjścia)"} />
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          className="btn btn-primary"
          disabled={step >= rows.length}
          onClick={() => setStep(step + 1)}
        >
          Następny krok
          <ArrowRight size={17} />
        </button>
        <button className="btn" onClick={() => setStep(0)}>
          <RotateCcw size={17} /> Od początku
        </button>
      </div>
    </section>
  );
}
