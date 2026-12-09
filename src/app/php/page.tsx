import type { Metadata } from "next";
import { PhpCourseHome } from "@/components/PhpCourse";

export const metadata: Metadata = {
  title: "PHP od zera do pętli · ClassHub",
  description:
    "10 lekcji PHP po polsku: przykłady, ćwiczenia, quizy i interaktywna symulacja pętli.",
};
export default function PhpPage() {
  return <PhpCourseHome />;
}
