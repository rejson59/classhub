import type { Metadata } from "next";
import NumberSystemsChapter from "@/components/NumberSystemsChapter";

export const metadata: Metadata = {
  title: "Systemy liczbowe · Podstawy informatyki · ClassHub",
  description:
    "Rozdział 1 podstaw informatyki: systemy dwójkowy, ósemkowy, dziesiątkowy i szesnastkowy, zamiana liczb, grupy bitów i prefiksy.",
};

export default function NumberSystemsPage() {
  return <NumberSystemsChapter />;
}
