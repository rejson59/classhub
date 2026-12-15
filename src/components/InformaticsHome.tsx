"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowRight,
  Binary,
  BookOpenCheck,
  Brain,
  CircuitBoard,
  Clock3,
  GraduationCap,
  ListChecks,
  Sparkles,
  Table2,
} from "lucide-react";
import { DIGITAL_LESSONS, DIGITAL_MINUTES, DIGITAL_QUESTION_COUNT, DIGITAL_PROGRESS_KEY } from "@/lib/digital-course";
import { LOGIC_LESSONS, LOGIC_MINUTES, LOGIC_QUESTION_COUNT } from "@/lib/logic-course";
import {
  NUMBER_CHAPTERS,
  NUMBER_LESSONS,
  NUMBER_MINUTES,
  NUMBER_QUESTION_COUNT,
} from "@/lib/number-systems-course";
import { LOGIC_PROGRESS_KEY } from "@/lib/logic-course";
import { NUMBER_PROGRESS_KEY } from "@/lib/number-systems-course";
import { useLessonProgress } from "@/lib/progress";
import { Header } from "./ui";

const CHAPTER_META = [
  {
    icon: Binary,
    accent: "var(--subject-informatics)",
    cover: "1011 0110",
    lessons: NUMBER_LESSONS.length,
    minutes: NUMBER_MINUTES,
    questions: NUMBER_QUESTION_COUNT,
    key: NUMBER_PROGRESS_KEY,
    ids: NUMBER_LESSONS.map((lesson) => lesson.id),
    parts: NUMBER_CHAPTERS[0].description,
    topics: ["Dwójkowy, ósemkowy, dziesiątkowy, szesnastkowy", "Zamiana w obie strony", "Grupy bitów i prefiksy"],
  },
  {
    icon: CircuitBoard,
    accent: "var(--subject-logic)",
    cover: "A 0 1 1 Y",
    lessons: LOGIC_LESSONS.length,
    minutes: LOGIC_MINUTES,
    questions: LOGIC_QUESTION_COUNT,
    key: LOGIC_PROGRESS_KEY,
    ids: LOGIC_LESSONS.map((lesson) => lesson.id),
    parts: NUMBER_CHAPTERS[1].description,
    topics: ["AND, OR, NOT, NAND, XOR…", "Tablice prawdy i upraszczanie", "Układy: sumator binarny"],
  },
  {
    icon: CircuitBoard,
    accent: "var(--subject-code)",
    cover: "CLK ↑ 0101",
    lessons: DIGITAL_LESSONS.length,
    minutes: DIGITAL_MINUTES,
    questions: DIGITAL_QUESTION_COUNT,
    key: DIGITAL_PROGRESS_KEY,
    ids: DIGITAL_LESSONS.map((lesson) => lesson.id),
    parts: NUMBER_CHAPTERS[2].description,
    topics: ["Sumatory, multipleksery i dekodery", "Przerzutniki D i rejestry", "Zegar, liczniki i przepełnienie"],
  },
];

export default function InformaticsHome() {
  // Hooks cannot be called in a loop, so each chapter gets its own call site.
  const numbers = useLessonProgress(NUMBER_PROGRESS_KEY, CHAPTER_META[0].ids);
  const logic = useLessonProgress(LOGIC_PROGRESS_KEY, CHAPTER_META[1].ids);
  const digital = useLessonProgress(DIGITAL_PROGRESS_KEY, CHAPTER_META[2].ids);
  const progress = [numbers, logic, digital];

  return (
    <>
      <Header back="/" title="Podstawy informatyki" />
      <main className="pi-page mx-auto w-full max-w-5xl px-4 pb-20 pt-6">
        <section className="pi-hero" aria-labelledby="pi-title">
          <div className="pi-hero-copy">
            <span className="pi-eyebrow"><Sparkles size={15} aria-hidden="true" /> Informatyka od środka</span>
            <h1 id="pi-title">
              <span className="pi-title-line">Podstawy</span>
              <span className="pi-title-line is-accent">informatyki</span>
            </h1>
            <p>
              Trzy rozdziały: jak komputer zapisuje liczby, podejmuje decyzje i zapamiętuje dane. Zrozumiale, na przykładach
              i bez magii — od bitów po układy cyfrowe.
            </p>
            <div className="pi-hero-actions">
              <Link href={NUMBER_CHAPTERS[0].href} className="pi-primary">
                Zacznij od systemów <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a href="#rozdzialy" className="pi-secondary">Zobacz rozdziały</a>
            </div>
            <div className="pi-hero-badges">
              <span className="pi-badge"><GraduationCap size={15} aria-hidden="true" /> 3 rozdziały</span>
              <span className="pi-badge"><BookOpenCheck size={15} aria-hidden="true" /> {NUMBER_LESSONS.length + LOGIC_LESSONS.length + DIGITAL_LESSONS.length} lekcji</span>
              <span className="pi-badge"><Clock3 size={15} aria-hidden="true" /> ok. {Math.round((NUMBER_MINUTES + LOGIC_MINUTES + DIGITAL_MINUTES) / 60)} h nauki</span>
            </div>
          </div>
          <div className="pi-hero-art" aria-hidden="true">
            <div className="pi-binary-chip"><span>01001101</span><span>11000010</span></div>
            <div className="pi-logic-chip"><span>A</span><span>B</span><strong>AND</strong><span>Y</span></div>
            <p>Bity i bramki.<br />Bez magii.</p>
          </div>
        </section>

        <section id="rozdzialy" className="pi-chapters" aria-labelledby="chapters-title">
          <div className="pi-section-heading">
            <div>
              <p className="pi-eyebrow">Program kursu</p>
              <h2 id="chapters-title">Trzy rozdziały</h2>
              <p className="muted">Zacznij od pierwszego albo przejdź do tematu, który potrzebny jest na jutro.</p>
            </div>
            <span className="pi-badge"><Table2 size={15} aria-hidden="true" /> {CHAPTER_META.reduce((sum, chapter) => sum + chapter.questions, 0)} pytań quizowych</span>
          </div>
          <div className="pi-chapter-grid">
            {CHAPTER_META.map((meta, index) => {
              const chapter = NUMBER_CHAPTERS[index];
              const item = progress[index];
              const percent = item.ready ? Math.round((item.completed.length / meta.lessons) * 100) : 0;
              const lessonList = index === 0 ? NUMBER_LESSONS : index === 1 ? LOGIC_LESSONS : DIGITAL_LESSONS;
              const next = lessonList.find((lesson) => !item.completed.includes(lesson.id)) ?? lessonList[0];
              return (
                <article key={chapter.id} className={`card pi-chapter ${index === 1 ? "is-logic" : ""}`} style={{ "--chapter": meta.accent } as CSSProperties}>
                  <div className="pi-chapter-cover" aria-hidden="true"><span>{meta.cover}</span></div>
                  <div className="pi-chapter-top">
                    <span className="pi-chapter-icon"><meta.icon size={26} strokeWidth={1.8} aria-hidden="true" /></span>
                    <span className="pi-chapter-number">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="pi-eyebrow">{chapter.label}</p>
                  <h3>{chapter.title}</h3>
                  <p className="muted">{meta.parts}</p>
                  <ul className="pi-chapter-topics">
                    {meta.topics.map((topic) => <li key={topic}>{topic}</li>)}
                  </ul>
                  <div className="pi-chapter-meta">
                    <span>{meta.lessons} lekcji</span>
                    <span>{meta.minutes} min</span>
                    <span>{meta.questions} pytań</span>
                    <span>{item.completed.length} zaliczonych</span>
                  </div>
                  <div className="pi-meter" aria-hidden="true"><span style={{ width: `${percent}%` }} /></div>
                  <div className="pi-chapter-actions">
                    <Link href={chapter.href} className="pi-primary">
                      {item.completed.length ? "Kontynuuj rozdział" : "Otwórz rozdział"} <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                    <Link href={`${chapter.href}/${next.id}`} className="pi-secondary">
                      {item.completed.length ? `Następna: ${next.title}` : `Zacznij: ${next.title}`}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="pi-how card" aria-labelledby="pi-how-title">
          <div className="pi-how-copy">
            <p className="pi-eyebrow"><Brain size={15} aria-hidden="true" /> Jak się uczyć</p>
            <h2 id="pi-how-title">Krótka teoria, natychmiastowa praktyka</h2>
            <p className="muted">
              W każdej lekcji znajdziesz wyjaśnienie z przykładami, interaktywne narzędzie, zadanie do samodzielnego
              sprawdzenia i quiz. Łatwo zweryfikujesz, czy temat jest naprawdę opanowany.
            </p>
          </div>
          <ul className="pi-how-list">
            <li><span>1</span><div><strong>Przeczytaj i przelicz</strong><p>Przykłady prowadzą krok po kroku, a narzędzia liczą za Ciebie — ale pokazują każdy etap.</p></div></li>
            <li><span>2</span><div><strong>Sprawdź się</strong><p>Wpisz wynik zadania: strona od razu powie, czy jest poprawny, i pokaże podpowiedź.</p></div></li>
            <li><span>3</span><div><strong>Zalicz lekcję</strong><p>Komplet punktów w quizie i samodzielnie potwierdzone zadanie zapisują lekcję jako zaliczoną.</p></div></li>
          </ul>
        </section>

        <p className="pi-privacy pi-footer-note">
          <ListChecks size={14} aria-hidden="true" /> Postęp zapisuje się tylko w tej przeglądarce, osobno dla każdego rozdziału.
          Nie jest wysyłany na serwer ani połączony z kontem.
        </p>
      </main>
    </>
  );
}

