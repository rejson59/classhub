"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, List, Search } from "lucide-react";
import { PHP_LESSONS, PHP_MODULES, WEB_SUBJECT_HREF } from "@/lib/php-course";

export function CourseSidebar({ current, completed }: { current: string; completed: string[] }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const normalized = query.trim().toLocaleLowerCase("pl");
  const matches = PHP_LESSONS.filter(lesson => `${lesson.title} ${lesson.short}`.toLocaleLowerCase("pl").includes(normalized));
  return (
    <aside className="course-sidebar" aria-label="Plan kursu">
      <noscript><style>{".course-menu { display: block !important; } .course-menu-toggle, .course-search { display: none !important; }"}</style></noscript>
      <button type="button" className="course-menu-toggle" aria-expanded={open} aria-controls="course-menu" onClick={() => setOpen(!open)}>
        <List size={20} /> Spis tematów <span>{open ? "Zwiń" : "Rozwiń"}</span>
      </button>
      <div id="course-menu" className={`course-menu ${open ? "is-open" : ""}`}>
        <Link href={WEB_SUBJECT_HREF} className="course-sidebar-title">PHP od podstaw</Link>
        <p className="muted mb-3 text-xs">{completed.length} / {PHP_LESSONS.length} lekcji zaliczonych</p>
        <label className="course-search">
          <Search size={16} aria-hidden="true" />
          <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Szukaj tematu…" aria-label="Szukaj tematu" />
        </label>
        <nav aria-label="Spis lekcji przedmiotu">
          {PHP_MODULES.map(module => {
            const lessons = matches.filter(lesson => module.lessons.includes(lesson.id));
            if (!lessons.length) return null;
            return <section key={module.id} className="course-nav-group">
              <h2>{module.title}</h2>
              <ul>{lessons.map(lesson => <li key={lesson.id}>
                <Link href={`${WEB_SUBJECT_HREF}/${lesson.id}`} aria-current={lesson.id === current ? "page" : undefined} className={`php-sidebar-link ${lesson.id === current ? "is-current" : ""}`}>
                  <span className="course-nav-number" aria-label={completed.includes(lesson.id) ? "Zaliczona" : undefined}>{completed.includes(lesson.id) ? <Check size={14} /> : PHP_LESSONS.indexOf(lesson) + 1}</span>
                  <span>{lesson.title}</span>
                </Link>
              </li>)}</ul>
            </section>;
          })}
        </nav>
        {!matches.length && <p role="status" className="muted py-4 text-sm">Brak tematów. Spróbuj innej nazwy.</p>}
        {query && <button type="button" className="course-clear" onClick={() => setQuery("")}>Wyczyść wyszukiwanie</button>}
      </div>
    </aside>
  );
}

export function CoursePager({ index, top = false }: { index: number; top?: boolean }) {
  const prev = PHP_LESSONS[index - 1];
  const next = PHP_LESSONS[index + 1];
  return <nav className="course-pager" aria-label={top ? "Szybka nawigacja lekcji" : "Nawigacja pomiędzy lekcjami"}>
    <Link href={prev ? `${WEB_SUBJECT_HREF}/${prev.id}` : WEB_SUBJECT_HREF} className="btn"><ArrowLeft size={17} />{prev ? "Poprzednia" : "Spis lekcji"}</Link>
    <Link href={next ? `${WEB_SUBJECT_HREF}/${next.id}` : WEB_SUBJECT_HREF} className="btn btn-primary">{next ? "Następna lekcja" : "Podsumowanie kursu"}<ArrowRight size={17} /></Link>
  </nav>;
}
