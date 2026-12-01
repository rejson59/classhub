import {
  CircleHelp,
  Hash,
  Link2,
  PenLine,
  Repeat2,
  Blocks,
  type LucideIcon,
} from "lucide-react";

export type SkillId = "pytania" | "polacz" | "zdania" | "liczby" | "czasowniki" | "opis";

export type SkillMeta = {
  id: SkillId;
  num: number;
  title: string;
  short: string;
  icon: LucideIcon;
  color: string; // css var name for accent
};

export const SKILLS: SkillMeta[] = [
  { id: "pytania", num: 1, title: "Pytania", short: "Wo? Wie? Was?", icon: CircleHelp, color: "var(--c1)" },
  { id: "polacz", num: 2, title: "Połącz", short: "Name · Alter · Hobby", icon: Link2, color: "var(--c2)" },
  { id: "zdania", num: 3, title: "Zdania", short: "Das ist Katrin…", icon: Blocks, color: "var(--c3)" },
  { id: "liczby", num: 4, title: "Liczby", short: "0 – 999", icon: Hash, color: "var(--c4)" },
  { id: "czasowniki", num: 5, title: "Czasowniki", short: "sein · haben · fahren…", icon: Repeat2, color: "var(--c5)" },
  { id: "opis", num: 6, title: "Opisz siebie", short: "4–5 zdań", icon: PenLine, color: "var(--c6)" },
];

export const SKILL_MAP = Object.fromEntries(SKILLS.map((s) => [s.id, s])) as Record<SkillId, SkillMeta>;

export const isSkill = (v: string): v is SkillId => v in SKILL_MAP;

export function levelOf(mastery: number, n: number): string {
  if (n === 0) return "Nowe";
  if (mastery >= 85) return "Mistrz";
  if (mastery >= 60) return "Dobrze";
  if (mastery >= 30) return "W drodze";
  return "Start";
}
