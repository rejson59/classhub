export type GateKind = "AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR" | "XNOR";

export type GateInfo = {
  kind: GateKind;
  name: string;
  short: string;
  expression: string;
  rule: string;
  example: string;
  note: string;
  color: string;
};

export const GATES: GateInfo[] = [
  {
    kind: "AND",
    name: "AND (iloczyn logiczny)",
    short: "„i” — wynik 1 tylko wtedy, gdy oba wejścia są 1.",
    expression: "Y = A · B",
    rule: "Y = 1 tylko dla A = 1 i B = 1. Czyli jak zwykłe mnożenie bitów: 1·1 = 1, pozostałe przypadki dają 0.",
    example: "A = 1, B = 1 → Y = 1",
    note: "W zapisie używa się też symboli ∧, & oraz &&.",
    color: "var(--c1)",
  },
  {
    kind: "OR",
    name: "OR (suma logiczna)",
    short: "„lub” — wynik 1, gdy przynajmniej jedno wejście jest 1.",
    expression: "Y = A + B",
    rule: "Y = 0 tylko dla A = 0 i B = 0. Wystarczy jedna jedynka, aby na wyjściu pojawiła się 1.",
    example: "A = 0, B = 1 → Y = 1",
    note: "W zapisie używa się też symboli ∨, | oraz ||.",
    color: "var(--c2)",
  },
  {
    kind: "NOT",
    name: "NOT (negacja)",
    short: "Odwraca wartość: 0 zamienia na 1, a 1 na 0.",
    expression: "Y = ¬A",
    rule: "Negacja ma tylko jedno wejście. Jeśli A = 0, to Y = 1; jeśli A = 1, to Y = 0.",
    example: "A = 0 → Y = 1",
    note: "Zapis: ¬A, A′, ~A albo !A.",
    color: "var(--c3)",
  },
  {
    kind: "NAND",
    name: "NAND (negacja iloczynu)",
    short: "AND z negacją: wynik 0 tylko dla dwóch jedynek.",
    expression: "Y = ¬(A · B)",
    rule: "Najpierw mnożymy logicznie, potem odwracamy wynik. Jedynka na wyjściu pojawia się w trzech przypadkach z czterech.",
    example: "A = 1, B = 1 → Y = 0",
    note: "NAND i NOR nazywa się bramkami uniwersalnymi — z samych NAND można zbudować każdą inną bramkę.",
    color: "var(--c4)",
  },
  {
    kind: "NOR",
    name: "NOR (negacja sumy)",
    short: "OR z negacją: wynik 1 tylko dla dwóch zer.",
    expression: "Y = ¬(A + B)",
    rule: "Najpierw dodajemy logicznie, potem odwracamy wynik. Jedynka na wyjściu pojawia się tylko wtedy, gdy oba wejścia są 0.",
    example: "A = 0, B = 0 → Y = 1",
    note: "NOR, podobnie jak NAND, jest bramką uniwersalną.",
    color: "var(--c5)",
  },
  {
    kind: "XOR",
    name: "XOR (alternatywa wykluczająca)",
    short: "„albo” — wynik 1, gdy wejścia są różne.",
    expression: "Y = A ⊕ B",
    rule: "Y = 1 dla A = 0, B = 1 oraz A = 1, B = 0. Dla dwóch zer i dwóch jedynek wynik to 0.",
    example: "A = 1, B = 0 → Y = 1",
    note: "XOR to dodawanie bitów bez przeniesienia — używamy go w sumatorach i sumach kontrolnych.",
    color: "var(--c6)",
  },
  {
    kind: "XNOR",
    name: "XNOR (równoważność)",
    short: "Wynik 1, gdy wejścia są takie same.",
    expression: "Y = ¬(A ⊕ B)",
    rule: "Y = 1 dla A = B: zarówno 0,0 jak i 1,1. To negacja XOR.",
    example: "A = 0, B = 0 → Y = 1",
    note: "Nazywany też bramką równości — porównuje dwa bity.",
    color: "var(--c1)",
  },
];

export const GATE_MAP = Object.fromEntries(GATES.map((gate) => [gate.kind, gate])) as Record<GateKind, GateInfo>;

/** Evaluates a gate with bits given as 0/1. NOT uses only the first input. */
export function evalGate(kind: GateKind, a: number, b: number): number {
  const left = a === 1;
  const right = b === 1;
  switch (kind) {
    case "AND":
      return left && right ? 1 : 0;
    case "OR":
      return left || right ? 1 : 0;
    case "NOT":
      return left ? 0 : 1;
    case "NAND":
      return left && right ? 0 : 1;
    case "NOR":
      return left || right ? 0 : 1;
    case "XOR":
      return left !== right ? 1 : 0;
    case "XNOR":
      return left === right ? 1 : 0;
  }
}

export function gateExpression(kind: GateKind, a: string, b: string): string {
  switch (kind) {
    case "NOT":
      return `¬${a}`;
    case "AND":
      return `${a} · ${b}`;
    case "OR":
      return `${a} + ${b}`;
    case "NAND":
      return `¬(${a} · ${b})`;
    case "NOR":
      return `¬(${a} + ${b})`;
    case "XOR":
      return `${a} ⊕ ${b}`;
    case "XNOR":
      return `¬(${a} ⊕ ${b})`;
  }
}

export type CircuitDefinition = {
  id: string;
  title: string;
  description: string;
  variables: string[];
  /** Outputs in display order; each gate refers to variables or earlier gate ids. */
  gates: { id: string; kind: GateKind; left: string; right: string; label: string }[];
  outputs: { id: string; label: string }[];
  usage: string;
};

export const CIRCUITS: CircuitDefinition[] = [
  {
    id: "sumator",
    title: "Sumator pełny (full adder)",
    description:
      "Dodaje trzy bity: A, B oraz przeniesienie z poprzedniej kolumny Cin. Zwraca sumę S oraz przeniesienie Cout.",
    variables: ["a", "b", "cin"],
    gates: [
      { id: "w1", kind: "XOR", left: "a", right: "b", label: "W1 = A ⊕ B" },
      { id: "w2", kind: "AND", left: "a", right: "b", label: "W2 = A · B" },
      { id: "s", kind: "XOR", left: "w1", right: "cin", label: "S = W1 ⊕ Cin" },
      { id: "w3", kind: "AND", left: "w1", right: "cin", label: "W3 = W1 · Cin" },
      { id: "cout", kind: "OR", left: "w2", right: "w3", label: "Cout = W2 + W3" },
    ],
    outputs: [
      { id: "s", label: "S — suma" },
      { id: "cout", label: "Cout — przeniesienie" },
    ],
    usage: "Tak dodaje się bity w procesorze; łańcuch sumatorów tworzy adder wielobitowy.",
  },
  {
    id: "alarm",
    title: "Alarm z czujników",
    description:
      "Dwa czujniki tworzą parę (A i B), kolejne dwa drugą parę (C i D). Alarm wyje, gdy któraś para zadziała jednocześnie.",
    variables: ["a", "b", "c", "d"],
    gates: [
      { id: "w1", kind: "AND", left: "a", right: "b", label: "W1 = A · B" },
      { id: "w2", kind: "AND", left: "c", right: "d", label: "W2 = C · D" },
      { id: "w3", kind: "OR", left: "w1", right: "w2", label: "W3 = W1 + W2" },
      { id: "y", kind: "NOT", left: "w3", right: "", label: "Y = ¬W3" },
    ],
    outputs: [{ id: "y", label: "Y — alarm wyłączony" }],
    usage: "Bramki NAND buduje się z AND i NOT — dokładnie tak jak tutaj, od środka na zewnątrz.",
  },
];

export type CircuitRow = {
  inputs: Record<string, number>;
  values: Record<string, number>;
  outputs: Record<string, number>;
};

export function simulateCircuit(circuit: CircuitDefinition, inputs: Record<string, number>): CircuitRow {
  const values: Record<string, number> = {};
  for (const variable of circuit.variables) values[variable] = inputs[variable] ? 1 : 0;
  for (const gate of circuit.gates) {
    const a = values[gate.left] ?? 0;
    const b = gate.right ? values[gate.right] ?? 0 : 0;
    values[gate.id] = evalGate(gate.kind, a, b);
  }
  const outputs: Record<string, number> = {};
  for (const output of circuit.outputs) outputs[output.id] = values[output.id] ?? 0;
  return { inputs, values, outputs };
}

export function circuitTruthTable(circuit: CircuitDefinition): CircuitRow[] {
  const count = circuit.variables.length;
  return Array.from({ length: 2 ** count }, (_, index) => {
    const inputs: Record<string, number> = {};
    circuit.variables.forEach((variable, position) => {
      inputs[variable] = (index >> (count - 1 - position)) & 1;
    });
    return simulateCircuit(circuit, inputs);
  });
}

/* ───────────────── Truth-table algebra ───────────────── */

export const TABLE_VARIABLES = ["a", "b", "c", "d"] as const;
export type TableVariable = (typeof TABLE_VARIABLES)[number];

/** Masks use one bit per truth-table row, row 0 = most significant bit. */
export const FULL_MASK = 0xffff;

export function maskForVariable(variable: TableVariable): number {
  const position = TABLE_VARIABLES.indexOf(variable);
  let mask = 0;
  for (let row = 0; row < 16; row += 1) {
    const bit = (row >> (3 - position)) & 1;
    if (bit) mask |= 1 << (15 - row);
  }
  return mask;
}

export function bitAt(mask: number, row: number): number {
  return (mask >> (15 - row)) & 1;
}

export function maskFromRows(rows: boolean[]): number {
  return rows.reduce((mask, value, index) => (value ? mask | (1 << (15 - index)) : mask), 0);
}

export function maskToRows(mask: number): boolean[] {
  return Array.from({ length: 16 }, (_, row) => bitAt(mask, row) === 1);
}

export function maskToHex(mask: number): string {
  return `0x${mask.toString(16).toUpperCase().padStart(4, "0")}`;
}

export function maskToBinary(mask: number): string {
  return mask.toString(2).padStart(16, "0").replace(/(.{4})(?=.)/g, "$1 ");
}

export const LOGIC_OPERATIONS = { not: (a: number) => (~a & FULL_MASK), and: (a: number, b: number) => a & b, or: (a: number, b: number) => a | b, xor: (a: number, b: number) => a ^ b };

export function termLabel(row: number): string {
  return TABLE_VARIABLES.map((variable, position) => {
    const on = ((row >> (3 - position)) & 1) === 1;
    return on ? variable : `¬${variable}`;
  }).join("·");
}

export function canonicalSop(mask: number): string {
  if (mask === 0) return "0";
  if (mask === FULL_MASK) return "1";
  return Array.from({ length: 16 }, (_, row) => row)
    .filter((row) => bitAt(mask, row) === 1)
    .map(termLabel)
    .join(" + ");
}

/* ───────────────── Parser ───────────────── */

type Token = { type: "var" | "const" | "not" | "and" | "or" | "xor" | "open" | "close"; value: string; position: number };

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  const text = input
    .replace(/[∧&]|&&|\*/g, "·")
    .replace(/[∨|]|\|\|/g, "+")
    .replace(/[~!]/g, "¬")
    .replace(/⊕|\^/g, "⊕")
    .replace(/[′']/g, "¬");
  let index = 0;
  while (index < text.length) {
    const character = text[index];
    if (/\s/.test(character)) {
      index += 1;
    } else if (/[a-d]/i.test(character)) {
      tokens.push({ type: "var", value: character.toLowerCase(), position: index });
      index += 1;
    } else if (character === "0" || character === "1") {
      tokens.push({ type: "const", value: character, position: index });
      index += 1;
    } else if (character === "¬") {
      tokens.push({ type: "not", value: character, position: index });
      index += 1;
    } else if (character === "·") {
      tokens.push({ type: "and", value: character, position: index });
      index += 1;
    } else if (character === "+") {
      tokens.push({ type: "or", value: character, position: index });
      index += 1;
    } else if (character === "⊕") {
      tokens.push({ type: "xor", value: character, position: index });
      index += 1;
    } else if (character === "(") {
      tokens.push({ type: "open", value: character, position: index });
      index += 1;
    } else if (character === ")") {
      tokens.push({ type: "close", value: character, position: index });
      index += 1;
    } else {
      throw new SyntaxError(`Nieznany znak „${character}”. Użyj liter a–d, nawiasów oraz symboli · + ⊕ ¬.`);
    }
  }
  return tokens;
}

/**
 * Parses a Boolean expression into a 16-row mask.
 * Grammar: OR → XOR → AND → NOT → atom. AND may be written implicitly (ab).
 */
export function parseExpression(input: string): number {
  const tokens = tokenize(input);
  let index = 0;
  const peek = () => tokens[index];
  const fail = (message: string): never => {
    throw new SyntaxError(message);
  };

  function parseOr(): number {
    let left = parseXor();
    while (peek()?.type === "or") {
      index += 1;
      left = LOGIC_OPERATIONS.or(left, parseXor());
    }
    return left;
  }
  function parseXor(): number {
    let left = parseAnd();
    while (peek()?.type === "xor") {
      index += 1;
      left = LOGIC_OPERATIONS.xor(left, parseAnd());
    }
    return left;
  }
  function parseAnd(): number {
    let left = parseNot();
    for (;;) {
      const token = peek();
      if (!token) break;
      if (token.type === "and") {
        index += 1;
        left = LOGIC_OPERATIONS.and(left, parseNot());
      } else if (token.type === "var" || token.type === "const" || token.type === "not" || token.type === "open") {
        left = LOGIC_OPERATIONS.and(left, parseNot());
      } else {
        break;
      }
    }
    return left;
  }
  function parseNot(): number {
    if (peek()?.type === "not") {
      index += 1;
      return LOGIC_OPERATIONS.not(parseNot());
    }
    return parseAtom();
  }
  function parseAtom(): number {
    const token = peek();
    if (!token) return fail("Wyrażenie kończy się zbyt wcześnie — brakuje operandu.");
    if (token.type === "var") {
      index += 1;
      return maskForVariable(token.value as TableVariable);
    }
    if (token.type === "const") {
      index += 1;
      return token.value === "1" ? FULL_MASK : 0;
    }
    if (token.type === "open") {
      index += 1;
      const value = parseOr();
      if (peek()?.type !== "close") fail("Brakuje nawiasu zamykającego ).");
      index += 1;
      return value;
    }
    return fail(`Nieoczekiwany symbol „${token.value}” na pozycji ${token.position + 1}.`);
  }

  const mask = parseOr();
  if (index < tokens.length) {
    fail(`Nadmiarowy symbol „${tokens[index].value}” na pozycji ${tokens[index].position + 1}.`);
  }
  return mask;
}

/** Variables that actually appear in an expression (ignoring constants). */
export function variablesInExpression(input: string): TableVariable[] {
  const found = new Set<TableVariable>();
  for (const character of input.toLowerCase()) {
    if ((TABLE_VARIABLES as readonly string[]).includes(character)) {
      found.add(character as TableVariable);
    }
  }
  return TABLE_VARIABLES.filter((variable) => found.has(variable));
}

/** Truth-table rows for the variables used, computed from a 4-variable mask. */
export function truthRowsForMask(mask: number, variables: TableVariable[]): { inputs: number[]; value: number }[] {
  const count = variables.length;
  return Array.from({ length: 2 ** count }, (_, index) => {
    const inputs = variables.map((variable, position) => (index >> (count - 1 - position)) & 1);
    const fullRow =
      (inputs[variables.indexOf("a")] ?? 0) * 8 +
      (inputs[variables.indexOf("b")] ?? 0) * 4 +
      (inputs[variables.indexOf("c")] ?? 0) * 2 +
      (inputs[variables.indexOf("d")] ?? 0) * 1;
    return { inputs, value: bitAt(mask, fullRow) };
  });
}

/**
 * Lenient check for lesson answers: accepts 0/1 as constants, a single
 * variable, or a decimal number when the expected answer is numeric.
 */
export function isLogicAnswerCorrect(input: string, expected: string): boolean {
  const cleanInput = input.trim();
  const cleanExpected = expected.trim();
  if (!cleanInput) return false;
  if (/^\d+$/.test(cleanExpected)) {
    return /^\d+$/.test(cleanInput) && Number(cleanInput) === Number(cleanExpected);
  }
  try {
    return parseExpression(cleanInput) === parseExpression(cleanExpected);
  } catch {
    return cleanInput.toLowerCase() === cleanExpected.toLowerCase();
  }
}

/* ───────────────── Expression evaluation and tautologies ───────────────── */

/** Renames the logic connectives to the operators the parser understands. */
function normalizeConnectives(input: string): string {
  return input
    .replace(/[∧&]|&&|\*/g, "·")
    .replace(/[∨|]|\|\|/g, "+")
    .replace(/[~!]/g, "¬")
    .replace(/⊕|\^/g, "⊕")
    .replace(/[′']/g, "¬");
}

/**
 * Evaluates an expression written with concrete 0/1 values.
 * Accepts ∧ ∨ ¬ as well as · + ¬, so school notation works out of the box.
 */
export function evaluateExpression(input: string): 0 | 1 {
  const text = normalizeConnectives(input).replace(/\s+/g, "");
  if (!text) throw new SyntaxError("Wpisz wyrażenie, np. 1 · (0 + 1).");
  if (!/^[01()·+⊕¬]+$/.test(text)) {
    throw new SyntaxError("Wyrażenie z wartościami może zawierać tylko 0, 1, nawiasy oraz operatory · + ⊕ ¬.");
  }
  const mask = parseExpression(text);
  // Constants only: every row must agree, otherwise the syntax is ambiguous.
  const rows = maskToRows(mask);
  if (rows.every(Boolean)) return 1;
  if (rows.every((value) => !value)) return 0;
  throw new SyntaxError("Nie udało się jednoznacznie obliczyć wyrażenia — sprawdź nawiasy.");
}

export type TautologyQuestion = {
  expression: string;
  isTautology: boolean;
  explanation: string;
};

/**
 * Checks whether the expression is true for every assignment of its variables.
 * For an expression with concrete 0/1 values it simply evaluates it.
 */
export function classifyExpression(input: string): "tautology" | "contradiction" | "contingent" {
  const mask = parseExpression(input);
  if (mask === FULL_MASK) return "tautology";
  if (mask === 0) return "contradiction";
  return "contingent";
}

export const TAUTOLOGY_QUESTIONS: TautologyQuestion[] = [
  {
    expression: "a + ¬a",
    isTautology: true,
    explanation: "Zmienna jest albo prawdziwa, albo fałszywa — suma logiczna zawsze daje 1.",
  },
  {
    expression: "a · ¬a",
    isTautology: false,
    explanation: "Zmienna nie może być jednocześnie prawdziwa i fałszywa — iloczyn zawsze daje 0 (sprzeczność).",
  },
  {
    expression: "a · b",
    isTautology: false,
    explanation: "Dla a = 1 i b = 0 wynik to 0, więc to nie tautologia.",
  },
  {
    expression: "¬(a · b) ⊕ (¬a + ¬b)",
    isTautology: false,
    explanation: "Z prawa de Morgana obie strony są równe, więc ich XOR zawsze daje 0 — to sprzeczność, nie tautologia.",
  },
  {
    expression: "a + ¬(a · b) + ¬a",
    isTautology: true,
    explanation: "a + ¬a daje 1, a OR z jedynką daje 1 niezależnie od b.",
  },
  {
    expression: "¬(a + b) + a + b",
    isTautology: true,
    explanation: "Wyrażenie x + ¬x z x = a + b jest zawsze prawdziwe.",
  },
  {
    expression: "¬a · b + a",
    isTautology: false,
    explanation: "Dla a = 0 i b = 0 wynik to 0 — nie każdy wiersz daje 1.",
  },
  {
    expression: "a ⊕ a",
    isTautology: false,
    explanation: "XOR dwóch takich samych wartości to zawsze 0 — to sprzeczność.",
  },
];

const GATE_WORDS = /\b(XNOR|NAND|NOR|XOR|AND|OR|NOT)\b/gi;

/**
 * Evaluates an expression written both with gate names (AND, NOT, NAND…) and
 * with symbols. Names are converted to operators first; NAND(x, y), NOR(x, y)
 * and XNOR(x, y) become the matching negated expression. Only 0/1 allowed.
 */
export function evaluateSchool(expression: string): 0 | 1 {
  // Rename XNOR before XOR so the XOR rule cannot eat it.
  let text = expression.replace(/XNOR/gi, "@XNOR@");
  text = text.replace(GATE_WORDS, (word) => {
    const upper = word.toUpperCase();
    if (upper === "XOR") return "⊕";
    if (upper === "AND") return "·";
    if (upper === "OR") return "+";
    if (upper === "NOT") return "¬";
    return upper;
  });
  text = text.replace(/@XNOR@/g, "XNOR");
  text = text.replace(/\s+/g, "");
  // XNOR first: the NOR rule would otherwise match the tail of "XNOR".
  // XNOR(a, b) = a·b + ¬a·¬b (równość wejść). Only 0/1 operands are allowed here.
  text = text.replace(/XNOR\(([^,()]+),([^,()]+)\)/g, "(($1·$2)+(¬$1·¬$2))");
  // Gate calls with two arguments, e.g. NAND(1, 0).
  text = text.replace(/NAND\(([^,()]+),([^,()]+)\)/g, "¬($1·$2)");
  text = text.replace(/NOR\(([^,()]+),([^,()]+)\)/g, "¬($1+$2)");
  // Infix gate names between values, e.g. 1 NAND 0 (XNOR before NOR).
  text = text.replace(/([01])XNOR([01])/g, "(($1·$2)+(¬$1·¬$2))");
  text = text.replace(/([01])NAND([01])/g, "¬($1·$2)");
  text = text.replace(/([01])NOR([01])/g, "¬($1+$2)");
  if (/NAND|NOR|XNOR/.test(text)) {
    throw new SyntaxError("Bramkę złożoną zapisz jako NAZWA(a, b), np. NAND(1, 0).");
  }
  return evaluateExpression(text);
}
