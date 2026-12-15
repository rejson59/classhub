import type { Metadata } from "next";
import DigitalChapter from "@/components/DigitalChapter";

export const metadata: Metadata = {
  title: "Układy cyfrowe · Podstawy informatyki · ClassHub",
  description: "Rozdział 3: układy kombinacyjne, sumatory, multipleksery, dekodery, przerzutniki, rejestry i liczniki. Lekcje z interaktywnymi symulatorami.",
};

export default function DigitalPage() { return <DigitalChapter />; }
