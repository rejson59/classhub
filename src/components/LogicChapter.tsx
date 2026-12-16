"use client";

import Link from "next/link";
import {
  ArrowRight,
  Binary,
  CheckCircle2,
  CircuitBoard,
  Clock3,
  ExternalLink,
  Info,
  ListChecks,
  PlayCircle,
  Sparkles,
  Table2,
} from "lucide-react";
import { LOGIC_LESSONS, LOGIC_MINUTES, LOGIC_PROGRESS_KEY, LOGIC_QUESTION_COUNT } from "@/lib/logic-course";
import { NUMBER_CHAPTERS } from "@/lib/number-systems-course";
import { useLessonProgress } from "@/lib/progress";
import { GateTable, CircuitSimulator, TruthTableExplorer, ExpressionCalculator } from "./LogicTools";
import { Header } from "./ui";

const CHAPTER = NUMBER_CHAPTERS[1];
const BASE = CHAPTER.href;

export default function LogicChapter() {
  const { completed, ready } = useLessonProgress(LOGIC_PROGRESS_KEY, LOGIC_LESSONS.map((lesson) => lesson.id));
  const next = LOGIC_LESSONS.find((lesson) => !completed.includes(lesson.id)) ?? LOGIC_LESSONS[0];

  return (
    <>
      <Header back="/podstawy-informatyki" title="Bramki logiczne" />
      <main className="pi-page pi-chapter-page is-logic mx-auto w-full max-w-5xl px-4 pb-20 pt-6">
        <nav className="pi-breadcrumbs" aria-label="Ścieżka nawigacji">
          <Link href="/podstawy-informatyki">Podstawy informatyki</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Bramki logiczne</span>
        </nav>

        <section className="pi-chapter-hero pi-chapter-hero-logic" aria-labelledby="logic-title">
          <div>
            <span className="pi-eyebrow"><CircuitBoard size={15} aria-hidden="true" /> {CHAPTER.label}</span>
            <h1 id="logic-title">Bramki logiczne</h1>
            <p>
              Komputer podejmuje miliony decyzji na sekundę, a każda z nich to wynik prostego działania na zerach
              i jedynkach. Poznaj bramki AND, OR, NOT i zobacz, jak łączą się w układy.
            </p>
            <div className="pi-hero-actions">
              <Link href={`${BASE}/${next.id}`} className="pi-primary">
                {ready && completed.length ? "Kontynuuj naukę" : "Zacznij pierwszą lekcję"} <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a href="#narzedzia" className="pi-secondary">Przejdź do symulatora</a>
            </div>
            <div className="pi-hero-badges">
              <span className="pi-badge"><Table2 size={15} aria-hidden="true" /> {LOGIC_LESSONS.length} lekcji</span>
              <span className="pi-badge"><Clock3 size={15} aria-hidden="true" /> {LOGIC_MINUTES} min</span>
              <span className="pi-badge"><ListChecks size={15} aria-hidden="true" /> {LOGIC_QUESTION_COUNT} pytań</span>
              {ready && completed.length > 0 && (
                <span className="pi-badge is-accent"><CheckCircle2 size={15} aria-hidden="true" /> {completed.length} zaliczonych</span>
              )}
            </div>
          </div>
          <div className="pi-chapter-art pi-chapter-art-logic" aria-hidden="true">
            <div className="pi-chip-row"><span>A = 1</span><span>B = 0</span></div>
            <div className="pi-chip-gate">AND</div>
            <div className="pi-art-eq">↓</div>
            <div className="pi-art-row"><span>Y</span><b>= 0</b></div>
          </div>
        </section>

        <section className="pi-chapter-outline" aria-labelledby="logic-outline-title">
          <div className="pi-section-heading">
            <div>
              <p className="pi-eyebrow">Co znajdziesz w środku</p>
              <h2 id="logic-outline-title">Plan rozdziału</h2>
              <p className="muted">Osiem lekcji: wyrażenia i tautologie, wszystkie bramki, rysowanie schematów, budowa układów i zastępowanie bramek.</p>
            </div>
            {ready && (
              <span className="pi-path-count">{completed.length}/{LOGIC_LESSONS.length}</span>
            )}
          </div>
          <ol className="pi-outline">
            {LOGIC_LESSONS.map((lesson) => {
              const done = completed.includes(lesson.id);
              return (
                <li key={lesson.id}>
                  <Link href={`${BASE}/${lesson.id}`} className={`pi-outline-item card ${done ? "is-done" : ""}`}>
                    <span className="pi-lesson-num" aria-hidden="true">{done ? <CheckCircle2 size={20} /> : String(lesson.num).padStart(2, "0")}</span>
                    <span className="pi-lesson-main">
                      <strong>{lesson.title}</strong>
                      <span className="muted">{lesson.short}</span>
                    </span>
                    <span className="pi-outline-time"><Clock3 size={13} aria-hidden="true" /> {lesson.minutes} min</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="narzedzia" className="pi-tools" aria-labelledby="logic-tools-title">
          <div className="pi-section-heading">
            <div>
              <p className="pi-eyebrow"><Sparkles size={15} aria-hidden="true" /> Na żywo</p>
              <h2 id="logic-tools-title">Narzędzia do ćwiczeń</h2>
              <p className="muted">Tablice prawdy, symulator układu i miejsce na własne wyrażenia logiczne.</p>
            </div>
          </div>
          <div className="pi-tools-grid">
            <GateTable />
            <CircuitSimulator circuitId="sumator" />
            <TruthTableExplorer />
            <ExpressionCalculator />
          </div>
        </section>

        <section className="pi-films card" aria-labelledby="logic-films-title">
          <div className="pi-films-head">
            <div>
              <p className="pi-eyebrow"><PlayCircle size={15} aria-hidden="true" /> Materiały z lekcji</p>
              <h2 id="logic-films-title">Dwa filmy do tego rozdziału</h2>
              <p className="muted">
                Najpierw obejrzyj wyjaśnienie wyrażeń logicznych, a potem budowę i zastępowanie bramek. Lekcje w tym rozdziale
                rozwijają te zagadnienia.
              </p>
            </div>
          </div>
          <div className="pi-films-list">
            <a className="pi-film" href="https://www.youtube.com/watch?v=sENQKBT1CEQ" target="_blank" rel="noreferrer">
              <span className="pi-film-num">21</span>
              <span className="pi-film-main">
                <strong>Logika, wyrażenia logiczne, tautologie</strong>
                <span className="muted">Wartościowanie wyrażeń, kolejność działań i sprawdzanie tautologii.</span>
              </span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <a className="pi-film" href="https://www.youtube.com/watch?v=kK_6p4C8Fpo" target="_blank" rel="noreferrer">
              <span className="pi-film-num">24</span>
              <span className="pi-film-main">
                <strong>Bramki logiczne</strong>
                <span className="muted">AND, OR, NOT i bramki pochodne, układy z trzech bramek i zastępowanie bramek.</span>
              </span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="pi-chapter-tips pi-chapter-tips-logic card" aria-labelledby="logic-tips">
          <div>
            <p className="pi-eyebrow"><Info size={15} aria-hidden="true" /> Zapamiętaj</p>
            <h2 id="logic-tips">Zanim zaczniesz</h2>
          </div>
          <ul>
            <li><strong>0 i 1 to cała logika.</strong> Każde wejście bramki jest prawdziwe (1) albo fałszywe (0).</li>
            <li><strong>Tablica prawdy to mapa bramki.</strong> Dla dwóch wejść ma cztery wiersze, dla trzech — osiem.</li>
            <li><strong>Kółko znaczy „nie”.</strong> NAND to AND z negacją, NOR to OR z negacją.</li>
          </ul>
          <Link href={`${BASE}/${LOGIC_LESSONS[0].id}`} className="pi-primary">
            <Binary size={17} aria-hidden="true" /> Zacznij od bitów i prawdy
          </Link>
        </section>

        <nav className="pi-next-chapter card" aria-label="Następny rozdział">
          <div><p className="pi-eyebrow">Dalej: od bramek do pamięci</p><h2>Układy cyfrowe</h2><p className="muted">Sumatory, multipleksery, dekodery, przerzutniki i liczniki.</p></div>
          <Link href="/podstawy-informatyki/uklady-cyfrowe" className="pi-primary">Otwórz rozdział 3</Link>
        </nav>

        <nav className="pi-next-chapter card" aria-label="Poprzedni rozdział">
          <div>
            <p className="pi-eyebrow">Wróć do podstaw</p>
            <h2>Systemy liczbowe</h2>
            <p className="muted">Dwójkowy, ósemkowy, dziesiątkowy i szesnastkowy — jeden spójny system.</p>
          </div>
          <Link href={NUMBER_CHAPTERS[0].href} className="pi-secondary">Otwórz rozdział 1</Link>
        </nav>
      </main>
    </>
  );
}
