import type { Metadata } from "next";
import { PhpCourseHome } from "@/components/PhpCourse";

export const metadata: Metadata = {
  title: "Programowanie aplikacji internetowych · ClassHub",
  description:
    "Programowanie aplikacji internetowych: podstawy PHP, warunki, pętle, funkcje, parametry, return, referencje i strict_types.",
};
export default function PhpPage() {
  return <PhpCourseHome />;
}
