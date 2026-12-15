import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NumberSystemsLessonPage } from "@/components/NumberSystemsLessonPage";
import { NUMBER_LESSONS } from "@/lib/number-systems-course";

export function generateStaticParams() {
  return NUMBER_LESSONS.map((lesson) => ({ lesson: lesson.id }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lesson: string }>;
}): Promise<Metadata> {
  const { lesson: id } = await params;
  const lesson = NUMBER_LESSONS.find((item) => item.id === id);
  return {
    title: lesson
      ? `${lesson.title} · Systemy liczbowe · ClassHub`
      : "Systemy liczbowe · ClassHub",
    description: lesson?.short,
  };
}

export default async function NumberSystemsLessonRoute({
  params,
}: {
  params: Promise<{ lesson: string }>;
}) {
  const { lesson: id } = await params;
  const lesson = NUMBER_LESSONS.find((item) => item.id === id);
  if (!lesson) notFound();
  return <NumberSystemsLessonPage lesson={lesson} />;
}
