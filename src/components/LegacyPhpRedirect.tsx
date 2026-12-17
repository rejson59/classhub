"use client";

import { useEffect } from "react";
import Link from "next/link";

/** Static-export compatible redirect; do not rely on server redirect rules on Pages. */
export default function LegacyPhpRedirect({ href }: { href: string }) {
  const target = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${href}/`;
  useEffect(() => {
    window.location.replace(target + window.location.search + window.location.hash);
  }, [target]);
  return <main className="mx-auto max-w-3xl px-4 py-12">
    <noscript><meta httpEquiv="refresh" content={`0;url=${target}`} /></noscript>
    <h1 className="text-2xl font-black">Nowy adres przedmiotu</h1>
    <p className="mt-4">Programowanie aplikacji internetowych ma teraz własny adres. Przenoszę Cię na właściwą stronę. Zaliczenia pozostają zachowane.</p>
    <Link href={href} className="btn btn-primary mt-5">Przejdź do właściwej strony</Link>
  </main>;
}
