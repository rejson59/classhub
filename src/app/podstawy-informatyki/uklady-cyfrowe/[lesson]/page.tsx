import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DigitalLessonPage } from "@/components/DigitalLessonPage";
import { DIGITAL_LESSONS } from "@/lib/digital-course";

export function generateStaticParams() {
  return DIGITAL_LESSONS.map((lesson) => ({ lesson: lesson.id }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lesson: string }>;
}): Promise<Metadata> {
  const { lesson: id } = await params;
  const lesson = DIGITAL_LESSONS.find((item) => item.id === id);
  return {
    title: lesson
      ? `${lesson.title} · Układy cyfrowe · ClassHub`
      : "Układy cyfrowe · ClassHub",
    description: lesson?.short,
  };
}

export default async function DigitalLessonRoute({
  params,
}: {
  params: Promise<{ lesson: string }>;
}) {
  const { lesson: id } = await params;
  const lesson = DIGITAL_LESSONS.find((item) => item.id === id);
  if (!lesson) notFound();
  return <DigitalLessonPage lesson={lesson} />;
}
