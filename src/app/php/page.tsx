import type { Metadata } from "next";
import { PhpCourseHome } from "@/components/PhpCourse";

export const metadata: Metadata = {
  title: "PHP od zera do pętli · ClassHub",
  description:
    "Kurs PHP dopasowany do materiałów z lekcji: echo, print, typy danych, kalkulatory zamówień i wszystkie cztery pętle.",
};
export default function PhpPage() {
  return <PhpCourseHome />;
}
