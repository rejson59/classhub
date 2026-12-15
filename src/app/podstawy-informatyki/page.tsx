import type { Metadata } from "next";
import InformaticsHome from "@/components/InformaticsHome";

export const metadata: Metadata = {
  title: "Podstawy informatyki · ClassHub",
  description:
    "Dwa rozdziały podstaw informatyki: systemy liczbowe (binarny, ósemkowy, dziesiątkowy, szesnastkowy) oraz bramki logiczne i układy.",
};

export default function InformaticsPage() {
  return <InformaticsHome />;
}
