"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3, Lightbulb, ListChecks, Target } from "lucide-react";
import type { Base } from "@/lib/number-systems";
import type { NumberLesson } from "@/lib/number-systems-course";
import type { LogicLesson } from "@/lib/logic-course";
import type { GateKind } from "@/lib/logic";
import {
  ChapterFooter,
  LessonQuiz,
  LogicExercise,
  NumberExercise,
} from "./InformaticsParts";
import { BaseConverter, PlaceValueTable } from "./BasesTool";
import { CircuitSimulator, GateTable } from "./LogicTools";
import { Header } from "./ui";

type Common = {
  chapterHref: string;
  chapterTitle: string;
  accent: string;
  themeClass: string;
  lessons: { id: string; num: number; title: string; short: string; minutes: number }[];
  completed: string[];
  complete: (id: string) => void;
  storageError: boolean;
  tools: ReactNode;
};

function LessonHeader({ chapterHref, chapterTitle, num, minutes, title, short, done }: {
  chapterHref: string;
  chapterTitle: string;
  num: number;
  minutes: number;
  title: string;
  short: string;
  done: boolean;
}) {
  return (
    <>
      <Link href={chapterHref} className="pi-back-link">
        <ArrowLeft size={16} aria-hidden="true" /> {chapterTitle}
      </Link>
      <header className="pi-lesson-header">
        <p className="pi-lesson-label">
          Lekcja {String(num).padStart(2, "0")} · <Clock3 size={13} aria-hidden="true" /> {minutes} min
          {done && <> · <CheckCircle2 size={13} aria-hidden="true" /> zaliczona</>}
        </p>
        <h1>{title}</h1>
        <p className="muted">{short}</p>
      </header>
    </>
  );
}

function Goals({ goals }: { goals: string[] }) {
  return (
    <aside className="pi-goals card" aria-labelledby="goals-title">
      <h2 id="goals-title"><Target size={17} aria-hidden="true" /> Po tej lekcji potrafisz</h2>
      <ul>
        {goals.map((goal) => <li key={goal}>{goal}</li>)}
      </ul>
    </aside>
  );
}

function LearnSections({ sections }: { sections: { heading: string; paragraphs: string[]; list?: string[] }[] }) {
  return (
    <div className="pi-learn">
      {sections.map((section) => (
        <section key={section.heading} className="pi-learn-section">
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.list && (
            <ul className="pi-learn-list">
              {section.list.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}

function ExampleTable({ rows }: { rows: { binary: string; decimal: number; octal: string; hex: string }[] }) {
  return (
    <div className="pi-tool card">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><BookOpen size={15} aria-hidden="true" /> Przykłady</p>
          <h3>Ta sama liczba w czterech systemach</h3>
          <p className="muted text-sm">Sprawdź w konwerterze, czy wszystko się zgadza.</p>
        </div>
      </div>
      <div className="pi-table-wrap">
        <table className="tbl">
          <thead>
            <tr><th>Dwójkowo</th><th>Dziesiętnie</th><th>Ósemkowo</th><th>Szesnastkowo</th></tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.binary}>
                <td className="pi-mono">{row.binary}</td>
                <td className="pi-num">{row.decimal}</td>
                <td className="pi-mono">{row.octal}</td>
                <td className="pi-mono pi-hex">{row.hex}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ExampleCards({ rows }: { rows: { title: string; expression: string; steps: string[]; result: string; note?: string }[] }) {
  return (
    <section aria-labelledby="examples-title">
      <div className="pi-examples-heading">
        <p className="pi-eyebrow"><BookOpen size={15} aria-hidden="true" /> Krok po kroku</p>
        <h2 id="examples-title">Przykłady z lekcji</h2>
        <p className="muted">Kliknij przykład, aby rozwinąć rozwiązanie.</p>
      </div>
      <div className="pi-examples">
      {rows.map((example) => (
        <details key={example.title} className="pi-example card">
          <summary>
            <span className="pi-example-main">
              <span>{example.title}</span>
              <strong>{example.expression}</strong>
            </span>
            <span className="pi-example-plus" aria-hidden="true">+</span>
          </summary>
          <div className="pi-example-body">
            <ol>{example.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            <p className="pi-example-result"><CheckCircle2 size={16} aria-hidden="true" /> {example.result}</p>
            {example.note && <p className="pi-note">{example.note}</p>}
          </div>
        </details>
      ))}
      </div>
    </section>
  );
}

export function NumberLessonView({ lesson, meta }: { lesson: NumberLesson; meta: Common }) {
  const done = meta.completed.includes(lesson.id);
  const themeClass = meta.themeClass;
  const index = meta.lessons.findIndex((item) => item.id === lesson.id);
  const next = meta.lessons[index + 1];
  const prev = meta.lessons[index - 1];
  const exercise = {
    prompt: lesson.exercise.prompt,
    answer: lesson.exercise.answer,
    hint: lesson.exercise.hint,
    input: lesson.exercise.input,
    from: lesson.exercise.from,
    to: lesson.exercise.to,
  };
  return (
    <>
      <Header back={meta.chapterHref} title={meta.chapterTitle} />
      <main
        className={`pi-page pi-lesson-page${themeClass} mx-auto w-full max-w-5xl px-4 pb-20 pt-6`}
        style={{ "--pi-accent": meta.accent } as React.CSSProperties}
      >
        <nav className="pi-lesson-jump" aria-label="Przejdź do części lekcji">
          <a href="#nauka">1. Nauka</a>
          <a href="#przyklady">2. Przykłady</a>
          <a href="#zadanie">3. Zadanie</a>
          <a href="#quiz">4. Quiz</a>
        </nav>
        <LessonHeader
          chapterHref={meta.chapterHref}
          chapterTitle={meta.chapterTitle}
          num={lesson.num}
          minutes={lesson.minutes}
          title={lesson.title}
          short={lesson.short}
          done={done}
        />
        <Goals goals={lesson.goals} />
        <div id="nauka">
          <LearnSections sections={lesson.sections} />
        </div>
        <div id="przyklady" className="pi-block">
          <ExampleTable rows={lesson.examples} />
          <div className="pi-tool-note">
            <Lightbulb size={16} aria-hidden="true" />
            <span>
              Wskazówka: przed przejściem do zadania spróbuj policzyć przykład samodzielnie. Konwerter poniżej pokaże
              kolejne kroki, gdy utkniesz.
            </span>
          </div>
        </div>
        <div id="zadanie" className="pi-block">
          <div className="pi-exercises-heading">
            <p className="pi-eyebrow"><Target size={15} aria-hidden="true" /> Praktyka</p>
            <h2>Zadanie do sprawdzenia</h2>
          </div>
          <NumberExercise exercise={exercise} />
        </div>
        <div className="pi-block">{meta.tools}</div>
        <LessonQuiz
          questions={lesson.quiz}
          heading={`Quiz: ${lesson.title}`}
          onPassed={() => meta.complete(lesson.id)}
        />
        {meta.storageError && <p className="pi-error">Przeglądarka blokuje zapis postępu. Wynik quizu jest widoczny tylko do odświeżenia strony.</p>}
        <ChapterFooter base={meta.chapterHref} next={next} prev={prev} completed={done} />
      </main>
    </>
  );
}

export function LogicLessonView({ lesson, meta }: { lesson: LogicLesson; meta: Common }) {
  const done = meta.completed.includes(lesson.id);
  const themeClass = meta.themeClass;
  const index = meta.lessons.findIndex((item) => item.id === lesson.id);
  const next = meta.lessons[index + 1];
  const prev = meta.lessons[index - 1];
  const exercise = {
    prompt: lesson.exercise.prompt,
    answer: lesson.exercise.answer,
    hint: lesson.exercise.hint,
  };
  return (
    <>
      <Header back={meta.chapterHref} title={meta.chapterTitle} />
      <main
        className={`pi-page pi-lesson-page${themeClass} mx-auto w-full max-w-5xl px-4 pb-20 pt-6`}
        style={{ "--pi-accent": meta.accent } as React.CSSProperties}
      >
        <nav className="pi-lesson-jump" aria-label="Przejdź do części lekcji">
          <a href="#nauka">1. Nauka</a>
          <a href="#przyklady">2. Przykłady</a>
          <a href="#zadanie">3. Zadanie</a>
          <a href="#quiz">4. Quiz</a>
        </nav>
        <LessonHeader
          chapterHref={meta.chapterHref}
          chapterTitle={meta.chapterTitle}
          num={lesson.num}
          minutes={lesson.minutes}
          title={lesson.title}
          short={lesson.short}
          done={done}
        />
        <Goals goals={lesson.goals} />
        <div id="nauka">
          <LearnSections sections={lesson.sections} />
        </div>
        <div id="przyklady" className="pi-block">
          <ExampleCards rows={lesson.examples} />
          {lesson.gates && (
            <div className="pi-block">
              <GateTable
                gates={lesson.gates as GateKind[]}
                title={`Bramki z tej lekcji: ${lesson.gates.join(", ")}`}
              />
              <div className="pi-gate-reminder">
                <ListChecks size={16} aria-hidden="true" />
                <span>
                  To tylko bramki z tej lekcji. Pełna tablica wszystkich siedmiu bramek — razem z NAND, NOR, XOR
                  i XNOR — jest na stronie rozdziału i w narzędziach poniżej.
                </span>
              </div>
            </div>
          )}
          {lesson.circuit && (
            <div className="pi-block">
              <CircuitSimulator circuitId={lesson.circuit} />
            </div>
          )}
        </div>
        <div id="zadanie" className="pi-block">
          <div className="pi-exercises-heading">
            <p className="pi-eyebrow"><Target size={15} aria-hidden="true" /> Praktyka</p>
            <h2>Zadanie do sprawdzenia</h2>
          </div>
          <LogicExercise exercise={exercise} />
        </div>
        <div className="pi-block">{meta.tools}</div>
        <LessonQuiz
          questions={lesson.quiz}
          heading={`Quiz: ${lesson.title}`}
          onPassed={() => meta.complete(lesson.id)}
        />
        {meta.storageError && <p className="pi-error">Przeglądarka blokuje zapis postępu. Wynik quizu jest widoczny tylko do odświeżenia strony.</p>}
        <ChapterFooter base={meta.chapterHref} next={next} prev={prev} completed={done} />
      </main>
    </>
  );
}
