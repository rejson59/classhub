import { Binary, Calculator, Code2, Languages, type LucideIcon } from "lucide-react";

export type Subject = {
  id: string;
  title: string;
  category: string;
  description: string;
  detail: string;
  href: string;
  icon: LucideIcon;
  color: string;
};

// Add another entry here when a subject and its page are ready.
export const SUBJECTS: Subject[] = [
  {
    id: "matematyka",
    title: "Matematyka",
    category: "Przedmioty ścisłe",
    description: "Szybka powtórka przed sprawdzianem: równania, nierówności i przedziały.",
    detail: "Wzory · przykłady · quiz",
    href: "/matematyka",
    icon: Calculator,
    color: "var(--subject-math)",
  },
  {
    id: "niemiecki",
    title: "Język niemiecki",
    category: "Języki obce",
    description: "Słownictwo, zdania i gramatyka w krótkich, przystępnych lekcjach.",
    detail: "6 tematów · notatki, fiszki i quizy",
    href: "/niemiecki",
    icon: Languages,
    color: "var(--subject-language)",
  },
  {
    id: "podstawy-informatyki",
    title: "Podstawy informatyki",
    category: "Informatyka",
    description: "Jak komputer liczy i jak podejmuje decyzje — systemy liczbowe, bramki logiczne i układy cyfrowe.",
    detail: "3 rozdziały · 19 lekcji · interaktywne narzędzia",
    href: "/podstawy-informatyki",
    icon: Binary,
    color: "var(--subject-informatics)",
  },
  {
    id: "php",
    title: "Programowanie aplikacji internetowych",
    category: "Informatyka",
    description: "PHP od podstaw: warunki, tablice, pętle, własne funkcje i strony internetowe.",
    detail: "14 lekcji · 4 części · przykłady i zadania",
    href: "/programowanie-aplikacji-internetowych",
    icon: Code2,
    color: "var(--subject-code)",
  },
];
