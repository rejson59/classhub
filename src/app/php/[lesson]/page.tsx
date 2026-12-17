import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegacyPhpRedirect from "@/components/LegacyPhpRedirect";
import { PHP_LESSONS, WEB_SUBJECT_HREF } from "@/lib/php-course";

export const metadata: Metadata = {
  title: "Nowy adres lekcji · Programowanie aplikacji internetowych · ClassHub",
  robots: { index: false, follow: true },
};
export const dynamicParams = false;
export function generateStaticParams() {
  return PHP_LESSONS.map(lesson => ({ lesson: lesson.id }));
}
export default async function LegacyPhpLesson({ params }: { params: Promise<{ lesson: string }> }) {
  const { lesson: id } = await params;
  if (!PHP_LESSONS.some(lesson => lesson.id === id)) notFound();
  return <LegacyPhpRedirect href={`${WEB_SUBJECT_HREF}/${id}`} />;
}
