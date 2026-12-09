import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { SUBJECTS } from "@/lib/subjects";
import { Header } from "./ui";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-5xl px-4 pb-20 pt-8 sm:pt-12">
        <section className="home-intro" aria-labelledby="home-title">
          <div className="home-intro-copy">
            <span className="home-eyebrow"><Sparkles size={16} aria-hidden="true" /> Twoje miejsce do nauki</span>
            <h1 id="home-title">Ucz się po swojemu.</h1>
            <p>Wybierz przedmiot i wróć do nauki wtedy, kiedy masz czas. Wszystkie materiały znajdziesz w jednym miejscu.</p>
            <a href="#przedmioty" className="home-intro-link">Zobacz przedmioty <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
          <div className="home-intro-decoration" aria-hidden="true">
            <BookOpen size={42} strokeWidth={1.6} />
            <span>Małe kroki.<br />Duże postępy.</span>
          </div>
        </section>

        <section id="przedmioty" className="scroll-mt-6 pt-12" aria-labelledby="subjects-title">
          <div className="subject-heading">
            <div>
              <p className="section-eyebrow">Twoja biblioteka</p>
              <h2 id="subjects-title">Przedmioty</h2>
              <p className="muted mt-2">Od czego chcesz dzisiaj zacząć?</p>
            </div>
            <span className="subject-count">{SUBJECTS.length} w bibliotece</span>
          </div>
          <ul className="subject-grid">
            {SUBJECTS.map((subject, index) => (
              <li key={subject.id}>
                <Link href={subject.href} className="subject-card" style={{ "--subject-color": subject.color } as React.CSSProperties}>
                  <div className="subject-card-top">
                    <span className="subject-icon"><subject.icon size={26} strokeWidth={1.8} aria-hidden="true" /></span>
                    <span className="subject-number">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="subject-card-content">
                    <span className="subject-category">{subject.category}</span>
                    <h3>{subject.title}</h3>
                    <p>{subject.description}</p>
                  </div>
                  <div className="subject-card-footer">
                    <span>{subject.detail}</span>
                    <span className="subject-arrow" aria-hidden="true"><ArrowRight size={18} /></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="muted mt-6 text-sm">Wybierz przedmiot, aby zobaczyć dostępne materiały i ćwiczenia.</p>
        </section>
      </main>
    </>
  );
}
