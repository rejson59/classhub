import { notFound } from "next/navigation";
import Quiz from "@/components/Quiz";
import Opis from "@/components/Opis";
import { SKILLS } from "@/lib/skills";
import type { SkillQuizId } from "@/lib/exercises";

export function generateStaticParams() {
  return [...SKILLS.map((s) => ({ skill: s.id })), { skill: "mix" }, { skill: "weak" }];
}

export default async function PracticePage({ params }: { params: Promise<{ skill: string }> }) {
  const { skill } = await params;
  if (skill === "opis") return <Opis />;
  if (skill === "mix" || skill === "weak") return <Quiz mode={skill} />;
  if (SKILLS.some((s) => s.id === skill)) return <Quiz mode={skill as SkillQuizId} />;
  notFound();
}
