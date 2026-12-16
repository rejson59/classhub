export type DrawingGate = "AND" | "OR" | "NOT";
export type DrawingStep = {
  id: string;
  gate: DrawingGate;
  inputs: string[];
  expression: string;
  instruction: string;
};
export type DrawingExample = {
  id: string;
  title: string;
  expression: string;
  typed: string;
  variables: string[];
  steps: DrawingStep[];
  tip: string;
};

/** Each step uses only inputs or outputs of earlier gates. No simplification is needed. */
export const DRAWING_EXAMPLES: DrawingExample[] = [
  {
    id: "and-or", title: "AND, potem OR", expression: "Y = A · B + C", typed: "Y = (A AND B) OR C", variables: ["A", "B", "C"],
    steps: [
      { id: "W1", gate: "AND", inputs: ["A", "B"], expression: "W1 = A · B", instruction: "Najpierw iloczyn A · B: narysuj AND. Do jego dwóch wejść doprowadź A i B, a wyjście podpisz W1." },
      { id: "Y", gate: "OR", inputs: ["W1", "C"], expression: "Y = W1 + C", instruction: "Ostatnie działanie to +, więc ostatnią bramką jest OR. Połącz wyjście AND (W1) z jednym wejściem OR, a C z drugim. Wyjście OR podpisz Y." },
    ],
    tip: "Dwie bramki. C omija AND i trafia prosto do OR. Nie łącz A, B i C do jednej bramki AND.",
  },
  {
    id: "not-and", title: "Negacja jednej litery", expression: "Y = ¬A · B", typed: "Y = (NOT A) AND B", variables: ["A", "B"],
    steps: [
      { id: "W1", gate: "NOT", inputs: ["A"], expression: "W1 = ¬A", instruction: "Negacja dotyczy tylko A. Narysuj NOT z jednym wejściem A. Kółko przy wyjściu oznacza odwrócenie sygnału." },
      { id: "Y", gate: "AND", inputs: ["W1", "B"], expression: "Y = W1 · B", instruction: "Do AND doprowadź wynik NOT (W1) i niezmienione B. Wyjście AND to Y. Nie neguj całego wyniku AND." },
    ],
    tip: "¬A · B to nie to samo co ¬(A · B). Tutaj ostatnią bramką jest AND, nie NOT.",
  },
  {
    id: "not-group", title: "Negacja całego nawiasu", expression: "Y = ¬(A · B)", typed: "Y = NOT (A AND B)", variables: ["A", "B"],
    steps: [
      { id: "W1", gate: "AND", inputs: ["A", "B"], expression: "W1 = A · B", instruction: "Najpierw zrealizuj wnętrze nawiasu: A i B trafiają do AND. Nazwij jego wyjście W1." },
      { id: "Y", gate: "NOT", inputs: ["W1"], expression: "Y = ¬W1", instruction: "Negacja obejmuje cały iloczyn, więc dopiero wyjście AND podłącz do NOT. Wyjście NOT to Y." },
    ],
    tip: "AND + NOT można zastąpić jedną bramką NAND (AND z kółkiem na wyjściu). Jeśli masz użyć tylko AND/OR/NOT, zostaw dwie osobne bramki.",
  },
  {
    id: "parallel", title: "Dwie gałęzie", expression: "Y = ¬A · (B + C)", typed: "Y = (NOT A) AND (B OR C)", variables: ["A", "B", "C"],
    steps: [
      { id: "W1", gate: "NOT", inputs: ["A"], expression: "W1 = ¬A", instruction: "Narysuj pierwszą gałąź: A przechodzi przez NOT, dając W1." },
      { id: "W2", gate: "OR", inputs: ["B", "C"], expression: "W2 = B + C", instruction: "Obok zbuduj niezależną gałąź OR z wejściami B i C. Nazwij wynik W2. Ta gałąź nie jest podłączona do NOT." },
      { id: "Y", gate: "AND", inputs: ["W1", "W2"], expression: "Y = W1 · W2", instruction: "Dwie gotowe gałęzie połącz bramką AND: W1 do jednego wejścia, W2 do drugiego. Dopiero tutaj sygnały się spotykają." },
    ],
    tip: "NOT i OR są niezależne — możesz narysować je w dowolnej kolejności. AND musi być za nimi. To trzy bramki, nie jeden szereg wszystkich wejść.",
  },
  {
    id: "two-products", title: "Dwa iloczyny i suma", expression: "Y = A · ¬B + C · D", typed: "Y = (A AND (NOT B)) OR (C AND D)", variables: ["A", "B", "C", "D"],
    steps: [
      { id: "W1", gate: "NOT", inputs: ["B"], expression: "W1 = ¬B", instruction: "Odwróć tylko B. Wyjście NOT nazwij W1. A nie przechodzi przez tę negację." },
      { id: "W2", gate: "AND", inputs: ["A", "W1"], expression: "W2 = A · W1", instruction: "Pierwszy iloczyn: doprowadź A i W1 do AND. Wyjście nazwij W2." },
      { id: "W3", gate: "AND", inputs: ["C", "D"], expression: "W3 = C · D", instruction: "Drugi iloczyn: osobny AND dla C i D. Jego wyjście to W3." },
      { id: "Y", gate: "OR", inputs: ["W2", "W3"], expression: "Y = W2 + W3", instruction: "Znak + łączy oba iloczyny. Doprowadź W2 i W3 do OR, a jego wyjście podpisz Y." },
    ],
    tip: "Cztery bramki: NOT, dwa AND, jeden OR. Patrząc od wyjścia Y wstecz, odzyskasz dokładnie pierwotny wzór.",
  },
];

export function drawingValues(example: DrawingExample, inputs: Record<string, number>) {
  const values: Record<string, number> = {};
  example.variables.forEach(id => { values[id] = inputs[id] ? 1 : 0; });
  example.steps.forEach(step => {
    const a = values[step.inputs[0]];
    const b = values[step.inputs[1]];
    values[step.id] = step.gate === "NOT" ? 1 - a : step.gate === "AND" ? a & b : a | b;
  });
  return values;
}

export type DrawingNode = { key: string; ref: string; x: number; y: number; step?: number; children: DrawingNode[] };

/** Tree layout: separate branches occupy separate rows; depth sets the signal direction. */
export function layoutDrawing(example: DrawingExample) {
  let leaves = 0;
  const nodes: DrawingNode[] = [];
  const build = (ref: string): DrawingNode => {
    const index = example.steps.findIndex(step => step.id === ref);
    const children = index < 0 ? [] : example.steps[index].inputs.map(build);
    const node: DrawingNode = {
      key: `node-${nodes.length}`, ref, step: index < 0 ? undefined : index,
      x: children.length ? Math.max(...children.map(child => child.x)) + 160 : 55,
      y: children.length ? children.reduce((sum, child) => sum + child.y, 0) / children.length : 65 + leaves++ * 86,
      children,
    };
    nodes.push(node);
    return node;
  };
  const root = build("Y");
  return { nodes, root, width: root.x + 130, height: Math.max(190, leaves * 86 + 35) };
}
