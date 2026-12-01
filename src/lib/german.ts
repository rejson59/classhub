const SMALL = [
  "null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn",
  "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn",
];
const TENS = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];

function under100(n: number): string {
  if (n < 20) return SMALL[n];
  const u = n % 10;
  const t = Math.floor(n / 10);
  if (u === 0) return TENS[t];
  return (u === 1 ? "ein" : SMALL[u]) + "und" + TENS[t];
}

export function numberToGerman(n: number): string {
  if (n < 100) return under100(n);
  const h = Math.floor(n / 100);
  const r = n % 100;
  const head = (h === 1 ? "ein" : SMALL[h]) + "hundert";
  return r === 0 ? head : head + under100(r);
}

/** Splits a number word into coloured parts for visual display: 172 -> [ein, hundert, zwei, und, siebzig] */
export function numberParts(n: number): { text: string; kind: "h" | "u" | "and" | "t" | "x" }[] {
  const parts: { text: string; kind: "h" | "u" | "and" | "t" | "x" }[] = [];
  const h = Math.floor(n / 100);
  const r = n % 100;
  if (h) {
    parts.push({ text: h === 1 ? "ein" : SMALL[h], kind: "u" });
    parts.push({ text: "hundert", kind: "h" });
  }
  if (r) {
    if (r < 20) parts.push({ text: SMALL[r], kind: "x" });
    else {
      const u = r % 10;
      const t = Math.floor(r / 10);
      if (u) {
        parts.push({ text: u === 1 ? "ein" : SMALL[u], kind: "u" });
        parts.push({ text: "und", kind: "and" });
      }
      parts.push({ text: TENS[t], kind: "t" });
    }
  }
  if (n === 0) parts.push({ text: "null", kind: "x" });
  return parts;
}

/** Normalises text so that umlauts / ß may be typed as ae/oe/ue/ss and spaces/hyphens are ignored. */
export function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/[\s\-–.,!?]/g, "");
}

export const PERSONS = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"] as const;

export type Verb = { inf: string; pl: string; forms: string[]; irregular?: number[] };

export const VERBS: Verb[] = [
  { inf: "wohnen", pl: "mieszkać", forms: ["wohne", "wohnst", "wohnt", "wohnen", "wohnt", "wohnen"] },
  { inf: "kommen", pl: "pochodzić / przychodzić", forms: ["komme", "kommst", "kommt", "kommen", "kommt", "kommen"] },
  { inf: "machen", pl: "robić", forms: ["mache", "machst", "macht", "machen", "macht", "machen"] },
  { inf: "fahren", pl: "jeździć", forms: ["fahre", "fährst", "fährt", "fahren", "fahrt", "fahren"], irregular: [1, 2] },
  { inf: "sein", pl: "być", forms: ["bin", "bist", "ist", "sind", "seid", "sind"], irregular: [0, 1, 2, 3, 4, 5] },
  { inf: "haben", pl: "mieć", forms: ["habe", "hast", "hat", "haben", "habt", "haben"], irregular: [1, 2] },
];
