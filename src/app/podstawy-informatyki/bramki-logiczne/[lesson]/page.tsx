import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LogicLessonPage } from "@/components/LogicLessonPage";
import { LOGIC_LESSONS } from "@/lib/logic-course";

export function generateStaticParams() {
  return LOGIC_LESSONS.map((lesson) => ({ lesson: lesson.id }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lesson: string }>;
}): Promise<Metadata> {
  const { lesson: id } = await params;
  const lesson = LOGIC_LESSONS.find((item) => item.id === id);
  return {
    title: lesson
      ? `${lesson.title} · Bramki logiczne · ClassHub`
      : "Bramki logiczne · ClassHub",
    description: lesson?.short,
  };
}

export default async function LogicLessonRoute({
  params,
}: {
  params: Promise<{ lesson: string }>;
}) {
  const { lesson: id } = await params;
  const lesson = LOGIC_LESSONS.find((item) => item.id === id);
  if (!lesson) notFound();
  return <LogicLessonPage lesson={lesson} />;
}
