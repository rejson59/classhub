"use client";

import Link from "next/link";
import {
  ArrowRight,
  Binary,
  BookOpen,
  CheckCircle2,
  Clock3,
  Hash,
  ListChecks,
  Sparkles,
  Table2,
} from "lucide-react";
import { NUMBER_CHAPTERS, NUMBER_LESSONS, NUMBER_MINUTES, NUMBER_PROGRESS_KEY, NUMBER_QUESTION_COUNT } from "@/lib/number-systems-course";
import { useLessonProgress } from "@/lib/progress";
import { BaseConverter, KeyNumbers, NibbleLookup, PlaceValueTable } from "./BasesTool";
import { Header } from "./ui";

const CHAPTER = NUMBER_CHAPTERS[0];
const BASE = CHAPTER.href;

export default function NumberSystemsChapter() {
  const { completed, ready } = useLessonProgress(NUMBER_PROGRESS_KEY, NUMBER_LESSONS.map((lesson) => lesson.id));
  const next = NUMBER_LESSONS.find((lesson) => !completed.includes(lesson.id)) ?? NUMBER_LESSONS[0];

  return (
    <>
      <Header back="/podstawy-informatyki" title="Systemy liczbowe" />
      <main className="pi-page pi-chapter-page mx-auto w-full max-w-5xl px-4 pb-20 pt-6">
        <nav className="pi-breadcrumbs" aria-label="Ścieżka nawigacji">
          <Link href="/podstawy-informatyki">Podstawy informatyki</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Systemy liczbowe</span>
        </nav>

        <section className="pi-chapter-hero" aria-labelledby="ns-title">
          <div>
            <span className="pi-eyebrow"><Binary size={15} aria-hidden="true" /> {CHAPTER.label}</span>
            <h1 id="ns-title">Systemy liczbowe</h1>
            <p>
              Komputer liczy zerami i jedynkami, a człowiek — dziesiątkami. W tym rozdziale nauczysz się tłumaczyć
              jedne zapisy na drugie, bez kalkulatora i bez zgadywania.
            </p>
            <div className="pi-hero-actions">
              <Link href={`${BASE}/${next.id}`} className="pi-primary">
                {ready && completed.length ? "Kontynuuj naukę" : "Zacznij pierwszą lekcję"} <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a href="#narzedzia" className="pi-secondary">Przejdź do narzędzi</a>
            </div>
            <div className="pi-hero-badges">
              <span className="pi-badge"><BookOpen size={15} aria-hidden="true" /> {NUMBER_LESSONS.length} lekcji</span>
              <span className="pi-badge"><Clock3 size={15} aria-hidden="true" /> {NUMBER_MINUTES} min</span>
              <span className="pi-badge"><ListChecks size={15} aria-hidden="true" /> {NUMBER_QUESTION_COUNT} pytań</span>
              {ready && completed.length > 0 && (
                <span className="pi-badge is-accent"><CheckCircle2 size={15} aria-hidden="true" /> {completed.length} zaliczonych</span>
              )}
            </div>
          </div>
          <div className="pi-chapter-art" aria-hidden="true">
            <div className="pi-art-row"><span>45</span><b>₁₀</b></div>
            <div className="pi-art-eq">=</div>
            <div className="pi-art-row"><span>101101</span><b>₂</b></div>
            <div className="pi-art-eq">=</div>
            <div className="pi-art-row"><span>55</span><b>₈</b></div>
            <div className="pi-art-eq">=</div>
            <div className="pi-art-row"><span>2D</span><b>₁₆</b></div>
          </div>
        </section>

        <section className="pi-chapter-outline" aria-labelledby="outline-title">
          <div className="pi-section-heading">
            <div>
              <p className="pi-eyebrow">Co znajdziesz w środku</p>
              <h2 id="outline-title">Plan rozdziału</h2>
              <p className="muted">Sześć lekcji od podstaw do prefiksów wielkości danych. Każda z osobnym zadaniem i quizem.</p>
            </div>
            {ready && (
              <span className="pi-path-count">{completed.length}/{NUMBER_LESSONS.length}</span>
            )}
          </div>
          <ol className="pi-outline">
            {NUMBER_LESSONS.map((lesson) => {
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

        <section id="narzedzia" className="pi-tools" aria-labelledby="tools-title">
          <div className="pi-section-heading">
            <div>
              <p className="pi-eyebrow"><Sparkles size={15} aria-hidden="true" /> Na żywo</p>
              <h2 id="tools-title">Narzędzia do ćwiczeń</h2>
              <p className="muted">Wszystko działa w przeglądarce. Zmieniaj dane i obserwuj, jak zmienia się wynik.</p>
            </div>
          </div>
          <div className="pi-tools-grid">
            <BaseConverter />
            <PlaceValueTable />
            <div className="pi-tools-split">
              <NibbleLookup />
              <KeyNumbers />
            </div>
          </div>
        </section>

        <section className="pi-chapter-tips card" aria-labelledby="ns-tips">
          <div>
            <p className="pi-eyebrow"><Hash size={15} aria-hidden="true" /> Zapamiętaj</p>
            <h2 id="ns-tips">Trzy zasady, które wystarczą na start</h2>
          </div>
          <ul>
            <li><strong>Podstawa decyduje o cyfrach.</strong> W systemie o podstawie b stoi tylko b różnych cyfr — od 0 do b − 1.</li>
            <li><strong>Wagi rosną od prawej.</strong> Najbardziej prawa pozycja ma wagę 1 (b⁰), kolejna b¹ i tak dalej.</li>
            <li><strong>Do dziesiątkowego mnożysz, do innego systemu dzielisz.</strong> Reszty czytaj od dołu do góry.</li>
          </ul>
          <Link href={`${BASE}/${NUMBER_LESSONS[0].id}`} className="pi-primary">
            <Table2 size={17} aria-hidden="true" /> Zacznij od systemów pozycyjnych
          </Link>
        </section>

        <nav className="pi-next-chapter card" aria-label="Następny rozdział">
          <div>
            <p className="pi-eyebrow">Następny rozdział</p>
            <h2>Bramki logiczne</h2>
            <p className="muted">Jak z prostych decyzji 0/1 powstają AND, OR, NOT i cały procesor.</p>
          </div>
          <Link href={NUMBER_CHAPTERS[1].href} className="pi-primary">Otwórz rozdział 2 <ArrowRight size={17} aria-hidden="true" /></Link>
        </nav>
      </main>
    </>
  );
}
