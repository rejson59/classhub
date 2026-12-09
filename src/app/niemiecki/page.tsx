import type { Metadata } from "next";
import GermanHome from "@/components/GermanHome";

export const metadata: Metadata = {
  title: "Język niemiecki · ClassHub",
  description: "Notatki, fiszki i ćwiczenia z języka niemieckiego.",
};

export default function GermanPage() {
  return <GermanHome />;
}
