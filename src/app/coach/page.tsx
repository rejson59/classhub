"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { BookOpen, Brain, Flame, Play, Target, TrendingUp, Trophy } from "lucide-react";
import { SKILLS, levelOf } from "@/lib/skills";
import { keyLabel, useProgress } from "@/lib/client";
import { Bar, Header, Ring } from "@/components/ui";

function readiness(v: number) {
  if (v >= 85) return "Gotowy na piątkę";
  if (v >= 65) return "Prawie gotowy";
  if (v >= 35) return "Jesteś w połowie drogi";
  return "Czas zacząć";
}

export default function CoachPage() {
  const { progress, loading } = useProgress();

  return (
    <>
      <Header back="/niemiecki" title="Postęp z niemieckiego" />
      <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-6">
        {loading && <div className="muted p-10 text-center font-bold">…</div>}
        {!loading && !progress && (
          <div className="card p-6 text-center font-bold">Nie udało się wczytać postępów. Spróbuj ponownie później.</div>
        )}

        {progress && (
          <div className="grid gap-5">
            <p className="muted text-sm">Statystyki dotyczą maksymalnie 600 ostatnich odpowiedzi; starsza aktywność może nie być uwzględniona w serii dni.</p>
            <section className="card rise flex flex-wrap items-center gap-5 p-5" style={{ background: "var(--card2)" }}>
              <Ring value={progress.overall} size={120} color="var(--accent)" />
              <div className="min-w-0 flex-1">
                <div className="muted flex items-center gap-2 text-sm font-black uppercase tracking-wider">
                  <TrendingUp size={16} /> Gotowość
                </div>
                <div className="hand text-3xl font-black leading-tight">{readiness(progress.overall)}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="chip">
                    <Flame size={14} style={{ color: "var(--c4)" }} /> {progress.streak}
                  </span>
                  <span className="chip">
                    <Target size={14} style={{ color: "var(--c2)" }} /> {progress.today}
                  </span>
                  <span className="chip">
                    <Trophy size={14} style={{ color: "var(--c3)" }} /> {progress.total}
                  </span>
                </div>
              </div>
              <Link href="/practice/weak" className="btn btn-primary w-full sm:w-auto">
                <Brain size={18} /> Słabe punkty
              </Link>
            </section>

            {SKILLS.map((s, i) => {
              const p = progress.skills[s.id];
              const advice =
                p.n === 0
                  ? "Jeszcze nie ćwiczone — zacznij od notatki."
                  : p.weak.length
                    ? "Do powtórki:"
                    : p.mastery < 85
                      ? "Bez słabych punktów. Zrób jeszcze serię, żeby utrwalić."
                      : "Opanowane. Wróć za kilka dni.";
              return (
                <section
                  key={s.id}
                  className="card rise p-4"
                  style={{ animationDelay: `${i * 50}ms`, "--sk": s.color } as CSSProperties}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="tile-ico shrink-0" style={{ width: 46, height: 46 }}>
                      <s.icon size={24} strokeWidth={2.4} />
                    </div>
                    <div className="min-w-[10rem] flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-lg font-black">
                          {s.num}. {s.title}
                        </h2>
                        <span className="chip" style={{ fontSize: "0.72rem" }}>
                          {levelOf(p.mastery, p.n)} · {p.mastery}%
                        </span>
                      </div>
                      <div className="mt-2">
                        <Bar value={p.mastery} color={s.color} />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/learn/${s.id}`} className="icon-btn sm" aria-label="Notatka">
                        <BookOpen size={16} />
                      </Link>
                      <Link href={`/practice/${s.id}`} className="icon-btn sm" aria-label="Ćwicz" style={{ background: s.color, color: "#fff" }}>
                        <Play size={16} fill="currentColor" />
                      </Link>
                    </div>
                  </div>
                  <div className="muted mt-3 text-sm font-bold">{advice}</div>
                  {p.weak.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {p.weak.slice(0, 8).map((k) => (
                        <span key={k} className="chip" style={{ borderColor: "var(--bad)" }}>
                          {keyLabel(k)}
                        </span>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </main>
    </>
  );
}
