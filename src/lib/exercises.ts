import { numberToGerman, numberParts, PERSONS, VERBS } from "./german";
import type { SkillId } from "./skills";

export type Q =
  | {
      type: "choice";
      skill: SkillId;
      key: string;
      prompt: string;
      sub?: string;
      options: string[];
      answer: string;
      explain?: string;
      speak?: string;
    }
  | {
      type: "type";
      skill: SkillId;
      key: string;
      prompt: string;
      sub?: string;
      answers: string[];
      shown: string;
      numeric?: boolean;
      explain?: string;
      speak?: string;
    }
  | {
      type: "build";
      skill: SkillId;
      key: string;
      prompt: string;
      sub?: string;
      tokens: string[];
      answer: string;
      speak?: string;
    }
  | {
      type: "match";
      skill: SkillId;
      key: string;
      prompt: string;
      left: string[];
      right: string[];
      pairs: Record<string, string>;
      hints: Record<string, string>;
    };

const rnd = (n: number) => Math.floor(Math.random() * n);
export function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = rnd(i + 1);
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}
const sample = <T,>(a: T[]) => a[rnd(a.length)];

function pick(pool: Q[], n: number, weak: string[]): Q[] {
  if (n <= 0) return [];
  const w = shuffle(pool.filter((q) => weak.includes(q.key)));
  const rest = shuffle(pool.filter((q) => !weak.includes(q.key)));
  const out: Q[] = [];
  const seen = new Set<string>();
  for (const q of [...w, ...rest]) {
    const id = JSON.stringify([q.type, q.prompt, "sub" in q ? q.sub : undefined]);
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(q);
    if (out.length >= n) break;
  }
  return shuffle(out);
}

/* ---------------- 1. PYTANIA ---------------- */

function pytania(n: number, weak: string[]): Q[] {
  const t: { s: string; q: string; k: string }[] = [
    { s: "Er wohnt [[in Chrzanów]].", q: "Wo wohnt er?", k: "wo" },
    { s: "Ich heiße [[Robert]].", q: "Wie heißt du?", k: "wie" },
    { s: "Kaya mag [[Sport]].", q: "Was mag Kaya?", k: "was" },
    { s: "Sie kommt [[aus Polen]].", q: "Woher kommt sie?", k: "woher" },
    { s: "Ich bin [[14 Jahre]] alt.", q: "Wie alt bist du?", k: "wiealt" },
    { s: "[[Max]] spielt Gitarre.", q: "Wer spielt Gitarre?", k: "wer" },
    { s: "Anna wohnt [[in Berlin]].", q: "Wo wohnt Anna?", k: "wo" },
    { s: "Tom mag [[Pizza]].", q: "Was mag Tom?", k: "was" },
    { s: "Ich komme [[aus Deutschland]].", q: "Woher kommst du?", k: "woher" },
    { s: "Lena spielt [[Fußball]].", q: "Was spielt Lena?", k: "was" },
    { s: "Du heißt [[Ida]].", q: "Wie heißt du?", k: "wie" },
    { s: "[[Lena]] wohnt in Wien.", q: "Wer wohnt in Wien?", k: "wer" },
  ];
  const wrongW = ["Wo", "Wie", "Was", "Woher", "Wer"];
  const pool: Q[] = t.map((x) => {
    const parts = x.q.split(" ");
    const first = parts[0];
    const wrongs = shuffle(wrongW.filter((w) => w !== first && !(x.k === "wiealt" && w === "Wie"))).slice(0, 3);
    const options = shuffle([x.q, ...wrongs.map((w) => [w, ...parts.slice(1)].join(" "))]);
    return {
      type: "choice",
      skill: "pytania",
      key: `q:${x.k}`,
      prompt: x.s,
      sub: "Jakie pytanie pasuje do podkreślonej części?",
      options,
      answer: x.q,
      explain: `${x.q}`,
      speak: x.q,
    };
  });
  const answers: Record<string, string> = {
    "Wie heißt du?": "Ich heiße Lena.",
    "Wo wohnst du?": "Ich wohne in Berlin.",
    "Wie alt bist du?": "Ich bin 15 Jahre alt.",
    "Was magst du?": "Ich mag Pizza.",
    "Woher kommst du?": "Ich komme aus Polen.",
  };
  const keyOf: Record<string, string> = {
    "Wie heißt du?": "wie",
    "Wo wohnst du?": "wo",
    "Wie alt bist du?": "wiealt",
    "Was magst du?": "was",
    "Woher kommst du?": "woher",
  };
  for (const [q, a] of Object.entries(answers)) {
    const others = Object.values(answers).filter((x) => x !== a);
    pool.push({
      type: "choice",
      skill: "pytania",
      key: `q:${keyOf[q]}`,
      prompt: q,
      sub: "Wybierz poprawną odpowiedź",
      options: shuffle([a, ...shuffle(others).slice(0, 3)]),
      answer: a,
      explain: a,
      speak: q,
    });
  }
  return pick(pool, n, weak);
}

/* ---------------- 2. POŁĄCZ ---------------- */

const CATS: Record<string, { pl: string; values: string[] }> = {
  Name: { pl: "imię", values: ["Ida", "Robert", "Kaya", "Max", "Lena"] },
  Beruf: { pl: "zawód", values: ["Lehrerin", "Lehrer", "Schüler", "Ärztin", "Köchin"] },
  Alter: { pl: "wiek", values: ["17", "13", "15", "21", "30"] },
  Hobby: { pl: "hobby", values: ["Musik", "Sport", "Gitarre", "Fußball", "Lesen"] },
  Lieblingsessen: { pl: "ulubione jedzenie", values: ["Pizza", "Pasta", "Pommes", "Eis", "Suppe"] },
  Wohnort: { pl: "miejsce zamieszkania", values: ["Berlin", "Chrzanów", "Wien", "Krakau"] },
  Land: { pl: "kraj", values: ["Polen", "Deutschland", "Österreich", "Schweiz"] },
};

function polacz(n: number, weak: string[]): Q[] {
  if (n <= 0) return [];
  const cats = Object.keys(CATS);
  const out: Q[] = [];
  const matches = n >= 5 ? 2 : 1;
  for (let m = 0; m < matches; m++) {
    const chosen = shuffle(cats).slice(0, 5);
    const pairs: Record<string, string> = {};
    const hints: Record<string, string> = {};
    chosen.forEach((c) => {
      pairs[sample(CATS[c].values)] = c;
      hints[c] = CATS[c].pl;
    });
    out.push({
      type: "match",
      skill: "polacz",
      key: "match",
      prompt: "Połącz wartość z kategorią",
      left: shuffle(Object.keys(pairs)),
      right: shuffle(chosen),
      pairs,
      hints,
    });
  }
  const pool: Q[] = [];
  cats.forEach((c) => {
    CATS[c].values.slice(0, 3).forEach((v) => {
      const wrong = shuffle(cats.filter((x) => x !== c)).slice(0, 3);
      pool.push({
        type: "choice",
        skill: "polacz",
        key: `cat:${c}`,
        prompt: v,
        sub: "Do jakiej kategorii należy?",
        options: shuffle([c, ...wrong]),
        answer: c,
        explain: `${v} → ${c} (${CATS[c].pl})`,
      });
    });
  });
  return shuffle([...out, ...pick(pool, Math.max(0, n - matches), weak)]);
}

/* ---------------- 3. ZDANIA ---------------- */

type Profile = {
  name: string;
  f: boolean;
  age: number;
  city: string;
  cityLoc: string;
  country: string;
  countryGen: string;
  job: string;
  jobPl: string;
  hobby: string;
  hobbyPl: string;
};

const PROFILES: Profile[] = [
  { name: "Katrin", f: true, age: 15, city: "Berlin", cityLoc: "Berlinie", country: "Deutschland", countryGen: "Niemiec", job: "Schülerin", jobPl: "uczennicą", hobby: "spielt Gitarre", hobbyPl: "gra na gitarze" },
  { name: "Max", f: false, age: 14, city: "Wien", cityLoc: "Wiedniu", country: "Österreich", countryGen: "Austrii", job: "Schüler", jobPl: "uczniem", hobby: "spielt Fußball", hobbyPl: "gra w piłkę" },
  { name: "Lena", f: true, age: 16, city: "Zürich", cityLoc: "Zurychu", country: "die Schweiz", countryGen: "Szwajcarii", job: "Schülerin", jobPl: "uczennicą", hobby: "hört Musik", hobbyPl: "słucha muzyki" },
  { name: "Tom", f: false, age: 13, city: "Hamburg", cityLoc: "Hamburgu", country: "Deutschland", countryGen: "Niemiec", job: "Schüler", jobPl: "uczniem", hobby: "spielt Tennis", hobbyPl: "gra w tenisa" },
];

function zdania(n: number, weak: string[]): Q[] {
  const pool: Q[] = [];
  const mk = (key: string, de: string, pl: string, p: Profile) =>
    pool.push({
      type: "build",
      skill: "zdania",
      key: `zd:${key}`,
      prompt: pl,
      sub: p.name,
      tokens: shuffle(de.split(" ")),
      answer: de,
      speak: de,
    });
  PROFILES.forEach((p) => {
    const S = p.f ? "Sie" : "Er";
    const s = p.f ? "sie" : "er";
    const Pl = p.f ? "Ona" : "On";
    const country = p.country.replace("die ", "");
    mk("intro", `Das ist ${p.name}.`, `To jest ${p.name}.`, p);
    mk("age", `${S} ist ${p.age} Jahre alt.`, `${Pl} ma ${p.age} lat.`, p);
    mk("come", `${S} kommt aus ${p.country === "die Schweiz" ? "der Schweiz" : country}.`, `${Pl} pochodzi z ${p.countryGen}.`, p);
    mk("live", `${S} wohnt in ${p.city}.`, `${Pl} mieszka w ${p.cityLoc}.`, p);
    mk("job", `${S} ist ${p.job}.`, `${Pl} jest ${p.jobPl}.`, p);
    mk("hobby", `${S} ${p.hobby}.`, `${Pl} ${p.hobbyPl}.`, p);
    mk(
      "both",
      `${S} kommt aus ${p.country === "die Schweiz" ? "der Schweiz" : country} und ${s} wohnt in ${p.city}.`,
      `${Pl} pochodzi z ${p.countryGen} i mieszka w ${p.cityLoc}.`,
      p,
    );
  });
  return pick(pool, n, weak);
}

/* ---------------- 4. LICZBY ---------------- */

function between(a: number, b: number) {
  return a + rnd(b - a + 1);
}

const NUM_CATS: { key: string; gen: () => number }[] = [
  { key: "teens", gen: () => between(13, 19) },
  { key: "tens", gen: () => between(2, 9) * 10 },
  { key: "und", gen: () => { let x = 0; do { x = between(21, 99); } while (x % 10 === 0); return x; } },
  { key: "hundreds", gen: () => between(1, 9) * 100 },
  { key: "hteen", gen: () => between(1, 9) * 100 + between(1, 19) },
  { key: "hund", gen: () => { let x = 0; do { x = between(1, 9) * 100 + between(21, 99); } while (x % 10 === 0); return x; } },
];

function liczby(n: number, weak: string[]): Q[] {
  const pool: Q[] = [];
  const used = new Set<number>();
  NUM_CATS.forEach((c) => {
    for (let i = 0; i < 3; i++) {
      let v = c.gen();
      let guard = 0;
      while (used.has(v) && guard++ < 20) v = c.gen();
      used.add(v);
      const words = numberToGerman(v);
      const expl = `${v} = ${numberParts(v).map((p) => p.text).join(" · ")}`;
      pool.push({
        type: "type",
        skill: "liczby",
        key: `n:de:${c.key}`,
        prompt: String(v),
        sub: "Napisz słownie po niemiecku (razem)",
        answers: [words],
        shown: words,
        explain: expl,
        speak: words,
      });
      pool.push({
        type: "type",
        skill: "liczby",
        key: `n:pl:${c.key}`,
        prompt: words,
        sub: "Zapisz cyframi",
        answers: [String(v)],
        shown: String(v),
        numeric: true,
        explain: expl,
        speak: words,
      });
    }
  });
  return pick(pool, n, weak);
}

/* ---------------- 5. CZASOWNIKI ---------------- */

function czasowniki(n: number, weak: string[]): Q[] {
  const pool: Q[] = [];
  VERBS.forEach((v) => {
    PERSONS.forEach((p, i) => {
      const form = v.forms[i];
      const pronouns = p === "er/sie/es" ? ["er", "sie", "es"] : p === "sie/Sie" ? ["sie", "Sie"] : [p];
      pool.push({
        type: "type",
        skill: "czasowniki",
        key: `v:${v.inf}:${i}`,
        prompt: `${p} ___`,
        sub: `${v.inf} · ${v.pl}`,
        answers: [form, ...pronouns.map((pr) => `${pr} ${form}`)],
        shown: form,
        explain: PERSONS.map((pp, j) => `${pp} ${v.forms[j]}`).join(" · "),
        speak: `${pronouns[0]} ${form}`,
      });
    });
  });
  return pick(pool, n, weak);
}

/* ---------------- API ---------------- */

export type SkillQuizId = Exclude<SkillId, "opis">;

export function generateFor(skill: SkillQuizId, n: number, weak: string[] = []): Q[] {
  switch (skill) {
    case "pytania": return pytania(n, weak);
    case "polacz": return polacz(n, weak);
    case "zdania": return zdania(n, weak);
    case "liczby": return liczby(n, weak);
    case "czasowniki": return czasowniki(n, weak);
  }
}

export const DEFAULT_COUNT: Record<SkillQuizId, number> = {
  pytania: 8,
  polacz: 6,
  zdania: 6,
  liczby: 8,
  czasowniki: 8,
};

export function generateMix(counts: Partial<Record<SkillQuizId, number>>, weak: string[] = []): Q[] {
  const out: Q[] = [];
  (Object.keys(counts) as SkillQuizId[]).forEach((s) => {
    const c = counts[s] ?? 0;
    if (c > 0) out.push(...generateFor(s, c, weak));
  });
  return shuffle(out);
}
