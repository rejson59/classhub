"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, CircuitBoard, Clock3, ListChecks } from "lucide-react";
import { DIGITAL_LESSONS, DIGITAL_MINUTES, DIGITAL_PROGRESS_KEY, DIGITAL_QUESTION_COUNT } from "@/lib/digital-course";
import { useLessonProgress } from "@/lib/progress";
import { Header } from "./ui";
import { CounterLab, MemoryLab, RoutingLab } from "./DigitalTools";

const BASE = "/podstawy-informatyki/uklady-cyfrowe";

export default function DigitalChapter() {
  const { completed, ready } = useLessonProgress(DIGITAL_PROGRESS_KEY, DIGITAL_LESSONS.map(item => item.id));
  const next = DIGITAL_LESSONS.find(item => !completed.includes(item.id)) ?? DIGITAL_LESSONS[0];
  return <>
    <Header back="/podstawy-informatyki" title="Układy cyfrowe" />
    <main className="pi-page pi-chapter-page is-logic mx-auto w-full max-w-5xl px-4 pb-20 pt-6" style={{ "--pi-accent": "var(--subject-code)" } as React.CSSProperties}>
      <nav className="pi-breadcrumbs" aria-label="Ścieżka nawigacji"><Link href="/podstawy-informatyki">Podstawy informatyki</Link><span aria-hidden="true">/</span><span aria-current="page">Układy cyfrowe</span></nav>
      <section className="pi-chapter-hero pi-chapter-hero-logic" aria-labelledby="digital-title">
        <div><span className="pi-eyebrow"><CircuitBoard size={15} aria-hidden="true" /> Rozdział 3</span><h1 id="digital-title">Układy cyfrowe</h1>
          <p>Bramki potrafią nie tylko podejmować decyzje. Zbuduj z nich dodawanie, wybór sygnału i pamięć. Poznaj różnicę między układem kombinacyjnym a sekwencyjnym — i zobacz, co zmienia zbocze zegara.</p>
          <div className="pi-hero-actions"><Link href={`${BASE}/${next.id}`} className="pi-primary">{ready && completed.length ? "Kontynuuj naukę" : "Zacznij pierwszą lekcję"}<ArrowRight size={17} aria-hidden="true" /></Link><a href="#laboratorium" className="pi-secondary">Otwórz laboratorium</a></div>
          <div className="pi-hero-badges"><span className="pi-badge">{DIGITAL_LESSONS.length} lekcji</span><span className="pi-badge"><Clock3 size={15} aria-hidden="true" />{DIGITAL_MINUTES} min</span><span className="pi-badge"><ListChecks size={15} aria-hidden="true" />{DIGITAL_QUESTION_COUNT} pytań</span>{ready && <span className="pi-badge">{completed.length}/{DIGITAL_LESSONS.length} zaliczonych</span>}</div>
        </div>
        <div className="pi-chapter-art pi-chapter-art-logic" aria-hidden="true"><div className="pi-chip-row"><span>D = 1</span><span>CLK ↑</span></div><div className="pi-chip-gate">PAMIĘĆ</div><div className="pi-art-eq">↓</div><div className="pi-art-row"><span>Q</span><b>= 1</b></div></div>
      </section>
      <section className="pi-chapter-outline" aria-labelledby="digital-outline-title">
        <div className="pi-section-heading"><div><p className="pi-eyebrow">Od sygnału do stanu</p><h2 id="digital-outline-title">Plan rozdziału</h2><p className="muted">Pięć lekcji z przykładami, zadaniami i quizami. Warto najpierw poznać bramki AND, OR, NOT i XOR.</p></div></div>
        <ol className="pi-outline">{DIGITAL_LESSONS.map(lesson => <li key={lesson.id}><Link href={`${BASE}/${lesson.id}`} className={`pi-outline-item card ${completed.includes(lesson.id) ? "is-done" : ""}`}><span className="pi-lesson-num" aria-hidden="true">{completed.includes(lesson.id) ? <CheckCircle2 size={20} /> : String(lesson.num).padStart(2, "0")}</span><span className="pi-lesson-main"><strong>{lesson.title}</strong><span className="muted">{lesson.short}</span></span><span className="pi-outline-time">{lesson.minutes} min</span><ArrowRight size={17} aria-hidden="true" /></Link></li>)}</ol>
      </section>
      <section id="laboratorium" className="pi-tools" aria-labelledby="digital-lab-title"><div className="pi-section-heading"><div><p className="pi-eyebrow">Przełącz, zapisz, policz</p><h2 id="digital-lab-title">Laboratorium układów</h2><p className="muted">Modele logiczne działają lokalnie. Pokazują ustalone wartości, nie opóźnienia sprzętu.</p></div></div><div className="pi-tools-grid"><RoutingLab /><MemoryLab /><CounterLab /></div></section>
      <section className="pi-chapter-tips card" aria-labelledby="digital-remember"><div><p className="pi-eyebrow">Zapamiętaj</p><h2 id="digital-remember">Wyjście a stan</h2></div><ul><li><strong>Kombinacyjny:</strong> wyjście zależy od bieżących wejść.</li><li><strong>Sekwencyjny:</strong> wynik zależy także od zapamiętanego stanu.</li><li><strong>Zegar:</strong> w tych modelach zapis następuje na zboczu narastającym.</li></ul><Link href="/podstawy-informatyki/bramki-logiczne" className="pi-secondary">Powtórz bramki logiczne</Link></section>
    </main>
  </>;
}
