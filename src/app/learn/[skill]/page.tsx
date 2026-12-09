import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight, Layers, Play } from "lucide-react";
import Lesson from "@/components/Lesson";
import { Header } from "@/components/ui";
import { SKILLS, isSkill } from "@/lib/skills";

export function generateStaticParams() {
  return SKILLS.map((s) => ({ skill: s.id }));
}

export default async function LearnPage({ params }: { params: Promise<{ skill: string }> }) {
  const { skill } = await params;
  if (!isSkill(skill)) notFound();
  const i = SKILLS.findIndex((s) => s.id === skill);
  const s = SKILLS[i];
  const prev = SKILLS[i - 1];
  const next = SKILLS[i + 1];

  return (
    <>
      <Header back="/niemiecki" title={`${s.num}. ${s.title}`} />
      <main className="mx-auto w-full max-w-3xl px-4 pb-36 pt-6">
        <div className="mb-6 flex items-center gap-4">
          <div className="tile-ico" style={{ "--sk": s.color } as React.CSSProperties}>
            <s.icon size={28} strokeWidth={2.4} />
          </div>
          <div>
            <h1 className="hand text-4xl font-black" style={{ color: s.color }}>
              {s.title}
            </h1>
            <div className="muted font-bold">{s.short}</div>
          </div>
        </div>

        <Lesson skill={s.id} />
      </main>

      <nav
        className="lesson-nav fixed inset-x-0 bottom-0 z-10 border-t-2 px-3 pt-3 sm:px-4"
        style={{ background: "var(--card)", borderColor: "var(--line)" }}
      >
        <div className="mx-auto flex max-w-3xl items-center gap-1 sm:gap-3">
          {prev ? (
            <Link href={`/learn/${prev.id}`} className="icon-btn" aria-label={prev.title}>
              <ChevronLeft size={22} />
            </Link>
          ) : (
            <span className="w-[44px] shrink-0" />
          )}
          <Link href={`/flashcards/${s.id}`} className="btn flex-1 !gap-1.5 !px-2 text-sm sm:!gap-2 sm:!px-4">
            <Layers size={17} /> Fiszki
          </Link>
          <Link href={`/practice/${s.id}`} className="btn btn-primary flex-1 !gap-1.5 !px-2 text-sm sm:!gap-2 sm:!px-4" style={{ background: s.color, color: "#fff" }}>
            <Play size={17} fill="currentColor" /> <span className="hidden sm:inline">Sprawdź wiedzę</span><span className="sm:hidden">Quiz</span>
          </Link>
          {next ? (
            <Link href={`/learn/${next.id}`} className="icon-btn" aria-label={next.title}>
              <ChevronRight size={22} />
            </Link>
          ) : (
            <span className="w-[44px] shrink-0" />
          )}
        </div>
      </nav>
    </>
  );
}
