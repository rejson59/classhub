import type { Metadata } from "next";
import LegacyPhpRedirect from "@/components/LegacyPhpRedirect";
import { WEB_SUBJECT_HREF } from "@/lib/php-course";

export const metadata: Metadata = {
  title: "Nowy adres · Programowanie aplikacji internetowych · ClassHub",
  robots: { index: false, follow: true },
};

export default function LegacyPhpPage() {
  return <LegacyPhpRedirect href={WEB_SUBJECT_HREF} />;
}
