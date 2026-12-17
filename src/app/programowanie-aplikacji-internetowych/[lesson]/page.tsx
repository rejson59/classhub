import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PhpLessonView } from "@/components/PhpCourse";
import { PHP_LESSONS } from "@/lib/php-course";

export function generateStaticParams() {
  return PHP_LESSONS.map((lesson) => ({ lesson: lesson.id }));
}
export const dynamicParams = false;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lesson: string }>;
}): Promise<Metadata> {
  const { lesson: id } = await params;
  const lesson = PHP_LESSONS.find((item) => item.id === id);
  return {
    title: lesson
      ? `${lesson.title} · Programowanie aplikacji internetowych · ClassHub`
      : "Programowanie aplikacji internetowych · ClassHub",
    description: lesson?.short,
  };
}
export default async function PhpLessonPage({
  params,
}: {
  params: Promise<{ lesson: string }>;
}) {
  const { lesson: id } = await params;
  const lesson = PHP_LESSONS.find((item) => item.id === id);
  if (!lesson) notFound();
  return <PhpLessonView key={lesson.id} lesson={lesson} />;
}
