"use client";

import { useCallback, useEffect, useState } from "react";
import { PERSONS, VERBS } from "./german";
import { readCommunitySession, rpc } from "./supabase";

const SKILLS = ["pytania", "polacz", "zdania", "liczby", "czasowniki", "opis"] as const;
export type SkillId = (typeof SKILLS)[number];
export type SkillProgress = { n: number; accuracy: number; mastery: number; weak: string[] };
export type Progress = {
  skills: Record<SkillId, SkillProgress>;
  overall: number;
  total: number;
  today: number;
  streak: number;
  recommend: { skill: SkillId; reason: "new" | "weak" | "polish" };
};

type Attempt = { skill: SkillId; item_key: string; correct: boolean; created_at: string };
type AttemptsResponse = { items?: Attempt[]; username?: string };
const GUEST_ATTEMPTS_KEY = "classhub-guest-attempts-v1";
const ALLOWED_SKILLS = new Set<string>(SKILLS);

function readGuestAttempts(): Attempt[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(GUEST_ATTEMPTS_KEY) || "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((row): row is Attempt =>
      row && typeof row === "object" && ALLOWED_SKILLS.has(row.skill) &&
      typeof row.item_key === "string" && typeof row.correct === "boolean" && typeof row.created_at === "string",
    ).slice(-600);
  } catch {
    return [];
  }
}

function dayKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function summarize(rows: Attempt[]): Progress {
  rows = [...rows].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  const skills = {} as Progress["skills"];
  for (const skill of SKILLS) {
    const mine = rows.filter((row) => row.skill === skill);
    const recent = mine.slice(0, 30);
    let totalWeight = 0;
    let correctWeight = 0;
    recent.forEach((row, index) => {
      const weight = Math.pow(0.93, index);
      totalWeight += weight;
      if (row.correct) correctWeight += weight;
    });
    const accuracy = totalWeight ? correctWeight / totalWeight : 0;
    const confidence = Math.min(1, mine.length / 10);
    const byKey = new Map<string, boolean[]>();
    for (const row of mine) {
      const group = byKey.get(row.item_key) ?? [];
      if (group.length < 3) group.push(row.correct);
      byKey.set(row.item_key, group);
    }
    const weak: string[] = [];
    byKey.forEach((values, key) => {
      if (values.filter(Boolean).length / values.length < 0.67) weak.push(key);
    });
    skills[skill] = {
      n: mine.length,
      accuracy: Math.round(accuracy * 100),
      mastery: Math.round(accuracy * confidence * 100),
      weak: weak.slice(0, 12),
    };
  }
  const overall = Math.round(SKILLS.reduce((sum, skill) => sum + skills[skill].mastery, 0) / SKILLS.length);
  const today = dayKey(new Date());
  const days = new Set(rows.map((row) => dayKey(new Date(row.created_at))));
  const todayCount = rows.filter((row) => dayKey(new Date(row.created_at)) === today).length;
  let streak = 0;
  const cursor = new Date();
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  const untouched = SKILLS.find((skill) => skills[skill].n === 0);
  const recommended = untouched ?? [...SKILLS].sort((a, b) => skills[a].mastery - skills[b].mastery)[0];
  const recommend = untouched
    ? { skill: recommended, reason: "new" as const }
    : { skill: recommended, reason: skills[recommended].weak.length ? "weak" as const : "polish" as const };
  return { skills, overall, total: rows.length, today: todayCount, streak, recommend };
}

export async function saveAttempts(items: { skill: string; key: string; correct: boolean }[]) {
  if (!items.length) return;
  const clean = items.filter((item) => ALLOWED_SKILLS.has(item.skill) && typeof item.key === "string" && typeof item.correct === "boolean")
    .slice(0, 100);
  if (!clean.length) return;
  try {
    const session = readCommunitySession();
    if (session) {
      await rpc<number>("classhub_attempts_save", {
        p_token: session.token,
        p_items: clean.map((item) => ({ skill: item.skill, key: item.key.slice(0, 64), correct: item.correct })),
      });
    } else {
      const prior = readGuestAttempts();
      const created = new Date().toISOString();
      const appended = clean.map((item) => ({ skill: item.skill as SkillId, item_key: item.key.slice(0, 64), correct: item.correct, created_at: created }));
      localStorage.setItem(GUEST_ATTEMPTS_KEY, JSON.stringify([...prior, ...appended].slice(-600)));
    }
  } catch (error) {
    console.warn("Nie udało się zapisać postępu.", error);
  }
  if (typeof window !== "undefined") window.dispatchEvent(new Event("classhub-progress-change"));
}

export async function fetchProgress(): Promise<Progress | null> {
  try {
    const session = readCommunitySession();
    let rows = readGuestAttempts();
    if (session) {
      const result = await rpc<AttemptsResponse>("classhub_attempts_get", { p_token: session.token });
      if (!Array.isArray(result.items)) return null;
      rows = result.items.filter((row) => ALLOWED_SKILLS.has(row.skill) && typeof row.item_key === "string" && typeof row.correct === "boolean");
    }
    return summarize(rows);
  } catch {
    return null;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress | null>(null);
  const [loading, setLoading] = useState(true);
  const reload = useCallback(async () => {
    setLoading(true);
    setProgress(await fetchProgress());
    setLoading(false);
  }, []);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      const current = await fetchProgress();
      if (alive) {
        setProgress(current);
        setLoading(false);
      }
    };
    void load();
    window.addEventListener("rj:session-change", load);
    window.addEventListener("classhub-progress-change", load);
    return () => {
      alive = false;
      window.removeEventListener("rj:session-change", load);
      window.removeEventListener("classhub-progress-change", load);
    };
  }, []);
  return { progress, loading, reload };
}

export function speak(text: string) {
  try {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/___/g, "").replace(/\[\[|\]\]/g, ""));
    u.lang = "de-DE";
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch {
    /* ignore */
  }
}

const Q_LABEL: Record<string, string> = {
  wo: "Wo? (gdzie)", wie: "Wie? (jak)", was: "Was? (co)", woher: "Woher? (skąd)", wiealt: "Wie alt? (ile lat)", wer: "Wer? (kto)",
};
const Z_LABEL: Record<string, string> = {
  intro: "Das ist…", age: "wiek (… Jahre alt)", come: "kommt aus…", live: "wohnt in…", job: "zawód (ist Schüler/in)", hobby: "hobby", both: "zdanie złożone (und)",
};
const N_LABEL: Record<string, string> = {
  teens: "13–19", tens: "20, 30, 40…", und: "21–99 (… und …)", hundreds: "100, 200…", hteen: "x01–x19", hund: "x21–x99",
};
const O_LABEL: Record<string, string> = {
  name: "imię (Ich heiße)", age: "wiek (Jahre alt)", from: "pochodzenie (komme aus)", live: "miejsce (wohne in)", job: "zawód / szkoła", hobby: "hobby (mag / spiele)", len: "długość (4–5 zdań)",
};

export function keyLabel(key: string): string {
  const [a, b, c] = key.split(":");
  switch (a) {
    case "q": return Q_LABEL[b] ?? key;
    case "cat": return `kategoria ${b}`;
    case "match": return "łączenie par";
    case "zd": return Z_LABEL[b] ?? key;
    case "n": return `${b === "de" ? "cyfry → słowa" : "słowa → cyfry"}: ${N_LABEL[c] ?? c}`;
    case "v": {
      const v = VERBS.find((x) => x.inf === b);
      const i = Number(c);
      return v ? `${PERSONS[i]} ${v.forms[i]} (${v.inf})` : key;
    }
    case "o": return O_LABEL[b] ?? key;
    default: return key;
  }
}
