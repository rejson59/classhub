"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Brain, ChevronLeft, Home, Volume2 } from "lucide-react";
import AccountControl from "@/components/AccountControl";
import LessonSyncNotice from "@/components/LessonSyncNotice";
import SaveNotice from "@/components/SaveNotice";
import { speak } from "@/lib/client";

export const THEMES = [
  { id: "zeszyt", name: "Jasny", c: "#16a34a", bg: "#f6f8f0", solid: true },
  { id: "ciemny", name: "Ciemny", c: "#16a34a", bg: "#111111", solid: true },
];

export function ThemeSwitcher() {
  const [theme, setTheme] = useState("zeszyt");
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const saved = document.documentElement.getAttribute("data-theme");
      if (saved && THEMES.some((item) => item.id === saved)) setTheme(saved);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);
  const pick = (id: string) => {
    setTheme(id);
    document.documentElement.setAttribute("data-theme", id);
    try {
      localStorage.setItem("lern-theme", id);
    } catch {
      /* ignore */
    }
  };
  return (
    <div className="flex items-center gap-1.5 rounded-2xl border-2 p-1.5" style={{ borderColor: "var(--line)", background: "var(--card)" }} role="radiogroup" aria-label="Motyw">
      {THEMES.map((t) => (
        <button
          key={t.id}
          role="radio"
          aria-checked={theme === t.id}
          aria-label={t.name}
          title={t.name}
          onClick={() => pick(t.id)}
          className="h-11 w-11 rounded-full border-2 transition-transform"
          style={{
            background: t.solid ? t.bg : `linear-gradient(135deg, ${t.bg} 50%, ${t.c} 50%)`,
            borderColor: "var(--line)",
            transform: theme === t.id ? "scale(1.18)" : "scale(1)",
            outline: theme === t.id ? "3px solid var(--accent)" : "none",
            outlineOffset: 2,
          }}
        />
      ))}
    </div>
  );
}

export function Header({ back, title, right }: { back?: string; title?: ReactNode; right?: ReactNode }) {
  return (
    <>
    <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 pt-4 sm:flex-nowrap">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {back ? (
          <Link href={back} className="icon-btn" aria-label="Wstecz">
            <ChevronLeft size={22} />
          </Link>
        ) : (
          <Link href="/" className="icon-btn" aria-label="ClassHub — strona główna" style={{ background: "var(--accent)", color: "var(--accent-ink)" }}>
            <span className="hand text-xl font-black">C</span>
          </Link>
        )}
        {title ? <div className="min-w-0 break-words text-lg font-bold">{title}</div> : <Link href="/" className="text-lg font-bold">ClassHub</Link>}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {right}
        <AccountControl />
        <Link href="/coach" className="icon-btn" aria-label="Postęp z niemieckiego" title="Postęp z niemieckiego">
          <Brain size={20} />
        </Link>
        {back && (
          <Link href="/" className="icon-btn" aria-label="Strona główna">
            <Home size={20} />
          </Link>
        )}
        <ThemeSwitcher />
      </div>
    </header>
    <SaveNotice />
    <LessonSyncNotice />
    </>
  );
}

export function Ring({ value, color, size = 84, children }: { value: number; color?: string; size?: number; children?: ReactNode }) {
  return (
    <div className="ring" style={{ "--p": value, "--rc": color, "--sz": `${size}px` } as CSSProperties}>
      <span style={{ fontSize: size / 4.2 }}>{children ?? `${value}%`}</span>
    </div>
  );
}

export function SpeakBtn({ text, small = true }: { text: string; small?: boolean }) {
  return (
    <button type="button" className={`icon-btn ${small ? "sm" : ""}`} onClick={() => speak(text)} aria-label="Odsłuchaj" title="Odsłuchaj">
      <Volume2 size={small ? 16 : 20} />
    </button>
  );
}

/** Renders text where [[x]] is highlighted like the green underline on the original sheet. */
export function Marked({ text }: { text: string }) {
  const parts = text.split(/(\[\[.*?\]\])/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[[") ? (
          <span key={i} className="hl">
            {p.slice(2, -2)}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

export function Bar({ value, color }: { value: number; color?: string }) {
  return (
    <div className="bar" style={{ "--bar": color } as CSSProperties}>
      <i style={{ width: `${value}%` }} />
    </div>
  );
}
