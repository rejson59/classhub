import { notFound } from "next/navigation";
import Flashcards from "@/components/Flashcards";
import { SKILLS, isSkill } from "@/lib/skills";

export function generateStaticParams() {
  return SKILLS.map((item) => ({ skill: item.id }));
}

export default async function FlashcardsPage({ params }: { params: Promise<{ skill: string }> }) {
  const { skill } = await params;
  if (!isSkill(skill)) notFound();
  return <Flashcards skill={skill} />;
}
