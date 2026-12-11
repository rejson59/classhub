import type { Metadata } from "next";
import LogicChapter from "@/components/LogicChapter";

export const metadata: Metadata = {
  title: "Bramki logiczne · Podstawy informatyki · ClassHub",
  description:
    "Rozdział 2 podstaw informatyki: bramki AND, OR, NOT, NAND, NOR, XOR, tablice prawdy, prawa de Morgana i układy kombinacyjne.",
};

export default function LogicPage() {
  return <LogicChapter />;
}
