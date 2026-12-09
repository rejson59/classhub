"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { BookOpen, Brain, Flame, Layers, Play, Sparkles, Languages, Target, Trophy } from "lucide-react";
import { SKILLS, SKILL_MAP, levelOf } from "@/lib/skills";
import { useProgress } from "@/lib/client";
import { Header, Ring } from "./ui";

export default function GermanHome() {
  const { progress, loading } = useProgress();
  const rec = progress?.recommend;
  const recSkill = rec ? SKILL_MAP[rec.skill] : null;

  return (
    <>
      <Header back="/" title="Język niemiecki" />
      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-6">
        {/* HERO */}
        <section className="grid gap-5 md:grid-cols-5">
          <div className="md:col-span-3">
            <div className="chip mb-3">
              <Languages size={15} /> język niemiecki
            </div>
            <h1 className="hand text-4xl font-black leading-tight sm:text-5xl">
              Język niemiecki
            </h1>
            <p className="muted mt-3 max-w-md text-lg font-semibold">Ucz się w swoim tempie: wybierz temat, przejrzyj notatki i sprawdź wiedzę.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Stat icon={<Flame size={18} />} label="seria dni" value={progress?.streak ?? "—"} color="var(--c4)" />
              <Stat icon={<Target size={18} />} label="dziś" value={progress?.today ?? "—"} color="var(--c2)" />
              <Stat icon={<Sparkles size={18} />} label="ostatnie odpowiedzi" value={progress?.total ?? "—"} color="var(--c3)" />
            </div>
            <p className="muted mt-2 text-xs">Statystyki obejmują do 600 ostatnich odpowiedzi; seria może być krótsza niż pełna historia.</p>
            {!loading && !progress && <p className="mt-2 text-sm font-bold" role="alert">Nie udało się wczytać postępów. Sprawdź połączenie i odśwież stronę.</p>}
          </div>

          {/* COACH */}
          <div className="card rise p-5 md:col-span-2" style={{ background: "var(--card2)" }}>
            <div className="flex items-center gap-4">
              <Ring value={progress?.overall ?? 0} size={92} color="var(--accent)">{progress ? `${progress.overall}%` : "—"}</Ring>
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm font-black uppercase tracking-wider muted">
                  <Brain size={16} /> Trener nauki
                </div>
                <div className="mt-1 text-lg font-black leading-tight">
                  {loading ? "Analizuję…" : !progress ? "Postęp niedostępny" : coachLine(progress.recommend.reason, recSkill?.title ?? "")}
                </div>
              </div>
            </div>
            {recSkill && (
              <Link
                href={rec!.reason === "new" ? `/learn/${recSkill.id}` : `/practice/${recSkill.id}`}
                className="btn btn-primary mt-4 w-full"
              >
                <recSkill.icon size={18} /> {recSkill.title}
                <Play size={16} />
              </Link>
            )}
            {!recSkill && !loading && (
              <Link href="/learn/pytania" className="btn btn-primary mt-4 w-full">
                <Play size={16} /> Start
              </Link>
            )}
          </div>
        </section>

        {/* SKILLS */}
        <section className="mt-10" aria-labelledby="german-topics">
          <div className="mb-5"><h2 id="german-topics" className="text-2xl font-bold">Wybierz temat</h2><p className="muted mt-1">Notatki, fiszki i ćwiczenia dla każdego tematu.</p></div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((s, i) => {
            const p = progress?.skills[s.id];
            const m = p?.mastery ?? 0;
            return (
              <div
                key={s.id}
                className="card tile rise"
                style={{ "--sk": s.color, animationDelay: `${i * 60}ms` } as CSSProperties}
              >
                <div className="flex items-start justify-between">
                  <div className="tile-ico">
                    <s.icon size={28} strokeWidth={2.4} />
                  </div>
                  <Ring value={m} size={58} color={s.color}>{progress ? `${m}%` : "—"}</Ring>
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="hand text-2xl font-black" style={{ color: s.color }}>
                      {s.num}.
                    </span>
                    <h3 className="text-xl font-black">{s.title}</h3>
                  </div>
                  <div className="muted font-semibold">{s.short}</div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="chip" style={{ fontSize: "0.75rem" }}>
                    {progress ? levelOf(m, p?.n ?? 0) : "Brak danych"}
                  </span>
                  <div className="flex gap-2">
                    <Link href={`/learn/${s.id}`} className="icon-btn" aria-label={`Notatka: ${s.title}`} title="Notatka">
                      <BookOpen size={20} />
                    </Link>
                    <Link
                      href={`/flashcards/${s.id}`}
                      className="icon-btn"
                      aria-label={`Fiszki: ${s.title}`}
                      title="Fiszki"
                    >
                      <Layers size={19} />
                    </Link>
                    <Link
                      href={`/practice/${s.id}`}
                      className="icon-btn"
                      aria-label={`Sprawdź wiedzę: ${s.title}`}
                      title="Sprawdź wiedzę"
                      style={{ background: s.color, color: "#fff" }}
                    >
                      <Play size={20} fill="currentColor" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        </section>

        {/* MODES */}
        <section className="mt-10" aria-labelledby="german-more"><h2 id="german-more" className="mb-5 text-2xl font-bold">Ćwicz i śledź postępy</h2><div className="grid gap-5 sm:grid-cols-3">
          <Link href="/practice/mix" className="card tile" style={{ background: "var(--accent)", color: "var(--accent-ink)" }}>
            <Trophy size={32} />
            <div className="text-xl font-black">Mini sprawdzian</div>
            <div className="font-semibold opacity-80">10 pytań z mieszanką tematów</div>
          </Link>
          <Link href="/practice/weak" className="card tile">
            <Target size={32} style={{ color: "var(--bad)" }} />
            <div className="text-xl font-black">Słabe punkty</div>
            <div className="muted font-semibold">Dobiera tematy wymagające powtórki</div>
          </Link>
          <Link href="/coach" className="card tile">
            <Brain size={32} style={{ color: "var(--c5)" }} />
            <div className="text-xl font-black">Mój postęp</div>
            <div className="muted font-semibold">Gotowość na sprawdzian</div>
          </Link>
          </div>
        </section>
      </main>
    </>
  );
}

function coachLine(reason: "new" | "weak" | "polish", title: string) {
  if (reason === "new") return `Zacznij od: ${title}`;
  if (reason === "weak") return `Najwięcej do poprawy: ${title}`;
  return `Szlifuj: ${title}`;
}

function Stat({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: number | string; color: string }) {
  return (
    <div className="card-flat flex items-center gap-2 px-3 py-2" style={{ boxShadow: "3px 3px 0 var(--shadow)" }}>
      <span style={{ color }}>{icon}</span>
      <span className="text-lg font-black">{value}</span>
      <span className="muted text-xs font-bold uppercase tracking-wide">{label}</span>
    </div>
  );
}
