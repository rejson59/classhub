export type Base = 2 | 8 | 10 | 16;

export const BASE_ORDER: Base[] = [2, 8, 10, 16];

export type BaseInfo = {
  base: Base;
  name: string;
  /** Locative form used in sentences such as „w systemie dwójkowym”. */
  inName: string;
  full: string;
  digits: string;
  digitSet: string;
  prefix: string;
  usage: string;
  sub: string;
};

export const BASE_INFO: Record<Base, BaseInfo> = {
  2: {
    base: 2,
    name: "Dwójkowy",
    inName: "dwójkowym",
    full: "system dwójkowy (binarny)",
    digits: "0–1",
    digitSet: "0 i 1",
    prefix: "0b",
    usage: "wnętrze komputera, flagi i maski bitowe",
    sub: "₂",
  },
  8: {
    base: 8,
    name: "Ósemkowy",
    inName: "ósemkowym",
    full: "system ósemkowy (oktalny)",
    digits: "0–7",
    digitSet: "0–7",
    prefix: "0o",
    usage: "uprawnienia plików w Linuxie (np. chmod 755), starsze systemy",
    sub: "₈",
  },
  10: {
    base: 10,
    name: "Dziesiątkowy",
    inName: "dziesiątkowym",
    full: "system dziesiątkowy (decymalny)",
    digits: "0–9",
    digitSet: "0–9",
    prefix: "",
    usage: "codzienny zapis liczb, ceny, daty, wyniki",
    sub: "₁₀",
  },
  16: {
    base: 16,
    name: "Szesnastkowy",
    inName: "szesnastkowym",
    full: "system szesnastkowy (heksadecymalny)",
    digits: "0–9, A–F",
    digitSet: "0–9 oraz A–F",
    prefix: "0x",
    usage: "kolory #FF8800, adresy pamięci, kody błędów",
    sub: "₁₆",
  },
};

const DIGITS = "0123456789ABCDEF";
const SUPERSCRIPT = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];

export function superscript(value: number): string {
  return String(value)
    .split("")
    .map((digit) => SUPERSCRIPT[Number(digit)] ?? digit)
    .join("");
}

export function baseLabel(text: string, base: Base): string {
  return `${text}${BASE_INFO[base].sub}`;
}

/** Value of a single digit character, or -1 when it is not a digit. */
export function digitValue(character: string): number {
  return DIGITS.indexOf(character.toUpperCase());
}

function clean(input: string, base: Base): string {
  let text = input.trim().replace(/[\s_]/g, "");
  const prefix = text.slice(0, 2).toLowerCase();
  if (base === 2 && prefix === "0b") text = text.slice(2);
  else if (base === 8 && (prefix === "0o" || prefix === "0q")) text = text.slice(2);
  else if (base === 16 && prefix === "0x") text = text.slice(2);
  return text;
}

/** First character that is not a valid digit in the given base, or null. */
export function findInvalidDigit(input: string, base: Base): string | null {
  for (const character of clean(input, base)) {
    const value = digitValue(character);
    if (value < 0 || value >= base) return character;
  }
  return null;
}

/**
 * Parses a whole number written in the given base. Spaces, underscores and
 * code prefixes (0b, 0o, 0x) are ignored. Invalid input returns null.
 */
export function parseInBase(input: string, base: Base): number | null {
  const text = clean(input, base);
  if (!text) return null;
  let value = 0;
  for (const character of text) {
    const digit = digitValue(character);
    if (digit < 0 || digit >= base) return null;
    if (value > Math.floor((Number.MAX_SAFE_INTEGER - digit) / base)) return null;
    value = value * base + digit;
  }
  return value;
}

export function toBase(value: number, base: Base, padTo = 0): string {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError("Obsługiwane są tylko nieujemne liczby całkowite.");
  }
  let rest = value;
  let output = "";
  do {
    output = DIGITS[rest % base] + output;
    rest = Math.floor(rest / base);
  } while (rest > 0);
  return output.padStart(padTo, "0");
}

export function convertBase(input: string, from: Base, to: Base): string | null {
  const value = parseInBase(input, from);
  return value === null ? null : toBase(value, to);
}

/** Accepts prefixes, spaces, underscores, upper/lower case and leading zeros. */
export function isAnswerCorrect(input: string, expected: string, base: Base): boolean {
  const given = parseInBase(input, base);
  const wanted = parseInBase(expected, base);
  return given !== null && wanted !== null && given === wanted;
}

export type PlaceDigit = {
  digit: string;
  value: number;
  power: number;
  weight: number;
  product: number;
};

/** Canonical digits of a number together with their positional weights. */
export function placeDigits(text: string, base: Base): PlaceDigit[] | null {
  const value = parseInBase(text, base);
  if (value === null) return null;
  const canonical = toBase(value, base);
  // Spread over a string compiles to __spreadArray when targeting ES2017.
  return canonical.split("").map((digit, index) => {
    const power = canonical.length - 1 - index;
    const weight = base ** power;
    return {
      digit,
      value: digitValue(digit),
      power,
      weight,
      product: digitValue(digit) * weight,
    };
  });
}

export function placeExpansion(text: string, base: Base): string | null {
  const value = parseInBase(text, base);
  const places = placeDigits(text, base);
  if (value === null || !places) return null;
  if (value === 0) return "0";
  return `${places.map((place) => `${place.value}·${base}${superscript(place.power)}`).join(" + ")} = ${value}`;
}

export type DivisionStep = {
  dividend: number;
  quotient: number;
  remainder: number;
  digit: string;
};

/** Repeated division by the base, from the original number down to quotient 0. */
export function divisionSteps(value: number, base: Base): DivisionStep[] {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError("Obsługiwane są tylko nieujemne liczby całkowite.");
  }
  const rows: DivisionStep[] = [];
  let rest = value;
  for (;;) {
    const quotient = Math.floor(rest / base);
    const remainder = rest % base;
    rows.push({
      dividend: rest,
      quotient,
      remainder,
      digit: DIGITS[remainder],
    });
    if (quotient === 0) return rows;
    rest = quotient;
  }
}

export type DigitGroup = {
  padded: string;
  groups: string[];
};

/** Splits digits into groups counted from the right, padding on the left. */
export function groupDigits(text: string, size: 3 | 4): DigitGroup {
  const groups: string[] = [];
  for (let end = text.length; end > 0; end -= size) {
    groups.unshift(text.slice(Math.max(0, end - size), end));
  }
  const padded = text.padStart(groups.length * size, "0");
  const paddedGroups = padded.match(new RegExp(`.{1,${size}}`, "g")) ?? [padded];
  return { padded, groups: paddedGroups };
}

export type Nibble = {
  decimal: number;
  binary: string;
  octal: string;
  hex: string;
};

export const NIBBLES: Nibble[] = Array.from({ length: 16 }, (_, index) => ({
  decimal: index,
  binary: toBase(index, 2, 4),
  octal: toBase(index, 8),
  hex: toBase(index, 16),
}));

function groupingSteps(text: string, size: 3 | 4, to: Base): string[] {
  const { padded, groups } = groupDigits(text, size);
  const names = groups.map((group) => {
    const value = parseInBase(group, 2);
    return `${group} → ${value === null ? "?" : toBase(value, to)}`;
  });
  return [
    `Dzielimy bity od prawej na grupy po ${size}: ${padded} → ${groups.join(" | ")}.`,
    `Zamieniamy każdą grupę na cyfrę: ${names.join(", ")}.`,
    `Pomijamy zera wiodące w pierwszej cyfrze i odczytujemy wynik: ${baseLabel(convertBase(text, 2, to) ?? "?", to)}.`,
  ];
}

function expansionSteps(text: string, size: 3 | 4, from: Base): string[] {
  const digits = text.split("");
  const expanded = digits.map((digit) => {
    const value = digitValue(digit);
    return `${digit} → ${toBase(value, 2, size)}`;
  });
  return [
    `Każdą cyfrę rozwijamy do ${size} bitów: ${expanded.join(", ")}.`,
    `Łączymy grupy: ${digits
      .map((digit) => toBase(digitValue(digit), 2, size))
      .join(" ")}.`,
    `Pomijamy zera wiodące i otrzymujemy ${baseLabel(convertBase(text, from, 2) ?? "?", 2)}.`,
  ];
}

/** A ready-to-show list of calculation steps in Polish. */
export function conversionSteps(input: string, from: Base, to: Base): string[] {
  const value = parseInBase(input, from);
  if (value === null) return [];
  const canonical = toBase(value, from);
  const target = toBase(value, to);
  if (from === to) return [`Liczba jest już w systemie ${BASE_INFO[to].inName}: ${baseLabel(target, to)}.`];

  if (from === 2 && to === 16) return groupingSteps(canonical, 4, 16);
  if (from === 2 && to === 8) return groupingSteps(canonical, 3, 8);
  if (from === 16 && to === 2) return expansionSteps(canonical, 4, 16);
  if (from === 8 && to === 2) return expansionSteps(canonical, 3, 8);

  const steps: string[] = [];
  if (from !== 10) {
    steps.push(`Rozpisujemy wagi pozycji: ${placeExpansion(canonical, from)}.`);
    if (to === 10) {
      steps.push(
        `Zatem ${baseLabel(canonical, from)} = ${baseLabel(target, to)}.`,
      );
      return steps;
    }
    steps.push(`Najpierw mamy wartość dziesiątkową ${value}. Teraz dzielimy przez ${to}:`);
  }
  const divisions = divisionSteps(value, to);
  steps.push(
    ...divisions.map(
      (row) =>
        `${row.dividend} ÷ ${to} = ${row.quotient} r ${row.remainder}${to === 16 ? ` (${row.digit})` : ""}`,
    ),
  );
  steps.push(`Reszty czytamy od dołu do góry: ${baseLabel(target, to)}.`);
  return steps;
}

/** Pads a binary string to whole groups of four and returns the grouped form. */
export function groupedBinary(value: number): string {
  const binary = toBase(value, 2);
  const padded = binary.padStart(Math.ceil(binary.length / 4) * 4, "0");
  return padded.match(/.{1,4}/g)?.join(" ") ?? padded;
}
