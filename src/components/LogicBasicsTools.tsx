"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, CircleHelp, Equal, Lightbulb, Play, RotateCcw, Sparkles, TriangleAlert, X } from "lucide-react";
import {
  TAUTOLOGY_QUESTIONS,
  classifyExpression,
  evalGate,
  evaluateSchool,
  type GateKind,
} from "@/lib/logic";

/* ───────── 1. Wartość wyrażenia złożonego z zer i jedynek ───────── */

const VALUE_EXAMPLES = ["A AND B", "NOT A", "A OR B", "NOT (A AND B)", "A XOR B"];



export function ValueCalculator() {
  const [expression, setExpression] = useState("A AND B · ¬C");
  const [values, setValues] = useState({ a: 1, b: 0, c: 1 });
  const substituted = expression.replace(/\b([ABC])\b/gi, (match) => String(values[match.toLowerCase() as "a" | "b" | "c"]));
  let result: 0 | 1 | null = null;
  let error: string | null = null;
  try {
    result = evaluateSchool(substituted);
  } catch (parseError) {
    error = parseError instanceof Error ? parseError.message : "Nie udało się obliczyć wyrażenia.";
  }
  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><Equal size={15} aria-hidden="true" /> Wartość wyrażenia</p>
          <h3>Podstaw 0 i 1, oblicz wynik</h3>
          <p className="muted text-sm">
            Wpisz wyrażenie z literami A, B, C lub nazwami bramek (AND, OR, NOT, NAND, XOR). Kolejność działań: nawiasy, NOT, AND, OR.
          </p>
        </div>
        <button type="button" className="btn btn-ghost pi-small-btn" onClick={() => { setExpression("(A OR B) AND NOT B"); setValues({ a: 1, b: 0, c: 1 }); }}>
          <RotateCcw size={15} /> Przykład
        </button>
      </div>
      <div className="pi-toggle-row">
        {(["a", "b", "c"] as const).map((key) => (
          <button
            key={key}
            type="button"
            role="switch"
            aria-checked={values[key] === 1}
            className={`pi-bit-toggle ${values[key] ? "is-on" : ""}`}
            onClick={() => setValues((previous) => ({ ...previous, [key]: previous[key] ? 0 : 1 }))}
            aria-label={`Wejście ${key.toUpperCase()}`}
          >
            <span>{key.toUpperCase()}</span>
            <b>{values[key]}</b>
          </button>
        ))}
      </div>
      <label className="pi-field pi-field-grow mt-3">
        <span>Wyrażenie logiczne</span>
        <input
          className="input pi-expression-input"
          value={expression}
          onChange={(event) => setExpression(event.target.value)}
          spellCheck={false}
          autoComplete="off"
          placeholder="np. (A AND B) OR NOT C"
        />
      </label>
      <div className="pi-examples-inline">
        {VALUE_EXAMPLES.map((example) => (
          <button key={example} type="button" className="pi-example-link" onClick={() => setExpression(example)}>{example}</button>
        ))}
      </div>
      <div className="pi-result-big" aria-live="polite">
        {error ? (
          <p className="pi-error" role="alert"><TriangleAlert size={17} aria-hidden="true" /> {error}</p>
        ) : (
          <>
            <span>Wynik Y</span>
            <strong className={result === 1 ? "is-one" : "is-zero"}>{result}</strong>
            <code>{substituted}</code>
          </>
        )}
      </div>
      <p className="pi-hint"><Lightbulb size={15} aria-hidden="true" /> AND daje 1 tylko dla dwóch jedynek, OR wystarczy jedna jedynka, NOT odwraca wartość. 1 + 1 = 1, bo to suma logiczna.</p>
    </div>
  );
}

/* ───────── 2. Detektyw logiczny: zgadnij bramkę ───────── */

type Puzzle = {
  inputs: string;
  samples: { a: number; b: number; y: number }[];
  answer: GateKind;
  solution: string;
};

const DETECTIVE_PUZZLES: Puzzle[] = [
  {
    inputs: "dwa wejścia A, B",
    samples: [
      { a: 1, b: 0, y: 0 },
      { a: 1, b: 1, y: 0 },
      { a: 0, b: 0, y: 1 },
    ],
    answer: "NOR",
    solution: "NOR daje 1 tylko dla pary 0 i 0. Pozostałe obserwacje (1,0) = 0 oraz (1,1) = 0 potwierdzają negację sumy.",
  },
  {
    inputs: "jedno wejście A",
    samples: [{ a: 1, b: 0, y: 0 }],
    answer: "NOT",
    solution: "Tylko NOT ma jedno wejście i odwraca wartość: ¬1 = 0.",
  },
  {
    inputs: "dwa wejścia A, B",
    samples: [
      { a: 1, b: 0, y: 0 },
      { a: 1, b: 1, y: 1 },
      { a: 0, b: 0, y: 0 },
    ],
    answer: "AND",
    solution: "AND: 1·0 = 0, 1·1 = 1 oraz 0·0 = 0. Tylko iloczyn logiczny pasuje do wszystkich trzech obserwacji.",
  },
  {
    inputs: "dwa wejścia A, B",
    samples: [
      { a: 0, b: 0, y: 1 },
      { a: 1, b: 1, y: 1 },
      { a: 1, b: 0, y: 0 },
    ],
    answer: "XNOR",
    solution: "XNOR daje 1 dla takich samych wejść (0,0 oraz 1,1), a 0 dla różnych.",
  },
  {
    inputs: "dwa wejścia A, B",
    samples: [
      { a: 0, b: 1, y: 1 },
      { a: 1, b: 1, y: 0 },
      { a: 0, b: 0, y: 0 },
    ],
    answer: "XOR",
    solution: "XOR daje 1 dla różnych wejść, a 0 dla dwóch jedynek i dwóch zer.",
  },
];

export function GateDetective() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<GateKind | null>(null);
  const [checked, setChecked] = useState(false);
  const puzzle = DETECTIVE_PUZZLES[index];
  const correct = choice === puzzle.answer;
  const options: GateKind[] = ["AND", "OR", "NOT", "NAND", "NOR", "XOR", "XNOR"];
  const reset = () => {
    setIndex((index + 1) % DETECTIVE_PUZZLES.length);
    setChoice(null);
    setChecked(false);
  };
  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><CircleHelp size={15} aria-hidden="true" /> Detektyw logiczny</p>
          <h3>Jaka bramka kryje się w pudełku?</h3>
          <p className="muted text-sm">
            Zagadka {index + 1} z {DETECTIVE_PUZZLES.length}. Bramka ma {puzzle.inputs}. Obserwacje:
          </p>
        </div>
        <button type="button" className="btn btn-ghost pi-small-btn" onClick={reset}>
          Następna zagadka <Play size={15} />
        </button>
      </div>
      <div className="pi-detective-samples">
        {puzzle.samples.map((sample) => (
          <div key={`${sample.a}${sample.b}`} className="pi-sample">
            <span>A = {sample.a}</span>
            {puzzle.answer !== "NOT" && <span>B = {sample.b}</span>}
            <span className="pi-sample-arrow" aria-hidden="true">→</span>
            <strong>Y = {sample.y}</strong>
          </div>
        ))}
      </div>
      <div className="pi-detective-options" role="group" aria-label="Wybierz bramkę">
        {options.map((kind) => (
          <button
            key={kind}
            type="button"
            className={`pi-detective-option ${choice === kind ? "is-selected" : ""} ${checked && kind === puzzle.answer ? "is-correct" : ""} ${checked && choice === kind && kind !== puzzle.answer ? "is-wrong" : ""}`}
            onClick={() => { setChoice(kind); setChecked(true); }}
            disabled={checked}
          >
            <span className="pi-gate-chip">{kind}</span>
          </button>
        ))}
      </div>
      <p className={`pi-feedback ${checked ? (correct ? "is-good" : "is-bad") : ""}`} aria-live="polite">
        {!checked && "Wybierz bramkę, która pasuje do wszystkich obserwacji."}
        {checked && correct && <><CheckCircle2 size={17} aria-hidden="true" /> Brawo — to bramka {puzzle.answer}.</>}
        {checked && !correct && <><X size={17} aria-hidden="true" /> Nie tym razem. Poprawna odpowiedź to {puzzle.answer}.</>}
      </p>
      {checked && <p className="pi-note">{puzzle.solution}</p>}
      {checked && (
        <p className="pi-solution-row">
          <button type="button" className="btn btn-primary" onClick={reset}>Następna zagadka <Play size={16} /></button>
        </p>
      )}
    </div>
  );
}

/* ───────── 2b. Układ z arkusza: A = 1, B = 0, C = 1 ───────── */

const ARKUSZ_ROWS = [
  { formula: "NOT (A AND B)", values: "NOT (1 · 0) = NOT 0 = 1", result: 1 },
  { formula: "(NOT C) OR B", values: "¬1 + 0 = 0 + 0 = 0", result: 0 },
  { formula: "(B OR C) AND A", values: "(0 + 1) · 1 = 1 · 1 = 1", result: 1 },
  { formula: "(NOT B) AND A", values: "¬0 · 1 = 1 · 1 = 1", result: 1 },
];

export function SequenceExercise() {
  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><Equal size={15} aria-hidden="true" /> Ćwiczenie z lekcji</p>
          <h3>Dwa sygnały, jeden wynik</h3>
          <p className="muted text-sm">Dla A = 1, B = 0, C = 1 oblicz kolejno cztery układy. Najpierw spróbuj sam, potem odsłoń wynik.</p>
        </div>
      </div>
      <ol className="pi-sequence-list">
        {ARKUSZ_ROWS.map((row) => (
          <li key={row.formula}>
            <details className="pi-details">
              <summary><span className="pi-mono">{row.formula}</span></summary>
              <p className="pi-solution"><strong>{row.values}</strong> → Y = {row.result}</p>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ───────── 3. Miniprojekt: inteligentna szklarnia ───────── */

export function GreenhouseDesigner() {
  const [a, setA] = useState(0); // sucha ziemia
  const [b, setB] = useState(1); // pada deszcz (1 = deszcz)
  return <GreenhousePanel a={a} b={b} setA={setA} setB={setB} />;
}

function GreenhousePanel({ a, b, setA, setB }: { a: number; b: number; setA: (v: number) => void; setB: (v: number) => void }) {
  const y = evalGate("AND", a, evalGate("NOT", b, 0));
  const notB = evalGate("NOT", b, 0);
  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><Sparkles size={15} aria-hidden="true" /> Miniprojekt</p>
          <h3>Inteligentna szklarnia</h3>
          <p className="muted text-sm">
            Zraszacz ma się włączyć (Y = 1) tylko wtedy, gdy ziemia jest sucha (A = 1) i nie pada (B = 0). Ustaw wejścia i sprawdź, jak sterować zraszaczem.
          </p>
        </div>
      </div>
      <div className="pi-toggle-row">
        <button type="button" role="switch" aria-checked={a === 1} className={`pi-bit-toggle ${a ? "is-on" : ""}`} onClick={() => setA(a ? 0 : 1)} aria-label="Ziemia sucha (A)">
          <span>Ziemia sucha A</span><b>{a}</b>
        </button>
        <button type="button" role="switch" aria-checked={b === 1} className={`pi-bit-toggle ${b ? "is-on" : ""}`} onClick={() => setB(b ? 0 : 1)} aria-label="Pada deszcz (B)">
          <span>Pada deszcz B</span><b>{b}</b>
        </button>
      </div>
      <div className="pi-greenhouse" aria-live="polite">
        <div className={`pi-greenhouse-gate ${notB ? "is-on" : ""}`}><span>NOT B = {notB}</span></div>
        <div className="pi-sample-arrow" aria-hidden="true">→</div>
        <div className={`pi-greenhouse-gate ${y ? "is-on" : ""}`}><span>A = {a}</span><strong>AND</strong><span>¬B = {notB}</span></div>
        <div className="pi-sample-arrow" aria-hidden="true">→</div>
        <div className={`pi-output ${y ? "is-on" : ""}`}><span>Zraszacz Y</span><strong>{y}</strong></div>
      </div>
      <p className="pi-note">
        Reguła: <span className="pi-mono">Y = A · ¬B</span>. Sygnał B przechodzi najpierw przez NOT („nie pada”), a wynik trafia
        razem z A do bramki AND.
      </p>
      <p className="pi-hint"><Lightbulb size={15} aria-hidden="true" /> B = 1 oznacza deszcz. Negacja zamienia go na „nie pada”, więc zraszacz włączy się dopiero, gdy sucho (A = 1) i be&nbsp;deszczu (¬B = 1).</p>
    </div>
  );
}

/* ───────── 4. Tautologie ───────── */

export function TautologyPractice() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [checked, setChecked] = useState(false);
  const classifications = useMemo(
    () => TAUTOLOGY_QUESTIONS.map((question) => classifyExpression(question.expression)),
    [],
  );
  const score = TAUTOLOGY_QUESTIONS.filter((question, index) => answers[index] === question.isTautology).length;
  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><Sparkles size={15} aria-hidden="true" /> Tautologie</p>
          <h3>Czy to tautologia?</h3>
          <p className="muted text-sm">
            Tautologia to wyrażenie prawdziwe dla każdego podstawienia zmiennych. Zaznacz odpowiedź i sprawdź — wynik pochodzi z pełnej tablicy prawdy.
          </p>
        </div>
      </div>
      <div className="pi-tautology-list">
        {TAUTOLOGY_QUESTIONS.map((question, index) => (
          <fieldset key={question.expression} className="pi-tautology-item">
            <legend><span className="pi-mono">{question.expression}</span></legend>
            <div className="pi-tautology-options">
              {[true, false].map((value) => {
                const chosen = answers[index] === value;
                const state = !checked
                  ? chosen ? "is-selected" : ""
                  : value === question.isTautology
                    ? "is-correct"
                    : chosen
                      ? "is-wrong"
                      : "";
                return (
                  <label key={String(value)} className={`pi-option ${state}`}>
                    <input
                      type="radio"
                      name={`tautology-${index}`}
                      checked={chosen}
                      onChange={() => setAnswers((previous) => ({ ...previous, [index]: value }))}
                      disabled={checked}
                    />
                    <span>{value ? "Tak, tautologia" : "Nie"}</span>
                  </label>
                );
              })}
            </div>
            {checked && (
              <p className="pi-explanation">
                <strong>{answers[index] === question.isTautology ? "Dobrze. " : "Sprawdź: "}</strong>
                {question.explanation}{" "}
                <span className="pi-mono muted">
                  {classifications[index] === "tautology" ? "0xFFFF" : classifications[index] === "contradiction" ? "0x0000" : "zera i jedynki w tablicy"}
                </span>
              </p>
            )}
          </fieldset>
        ))}
      </div>
      <div className="pi-quiz-footer">
        <div aria-live="polite">
          {checked ? <><strong>Wynik: {score}/{TAUTOLOGY_QUESTIONS.length}</strong><p>Powtórz zadania, w których się pomyliłeś.</p></> : <><strong>Odpowiedzi: {Object.keys(answers).length}/{TAUTOLOGY_QUESTIONS.length}</strong><p>Zaznacz odpowiedź przy każdym wyrażeniu.</p></>}
        </div>
        {checked ? (
          <button type="button" className="btn" onClick={() => { setAnswers({}); setChecked(false); }}><RotateCcw size={16} /> Jeszcze raz</button>
        ) : (
          <button type="button" className="btn btn-primary" disabled={Object.keys(answers).length !== TAUTOLOGY_QUESTIONS.length} onClick={() => setChecked(true)}>Sprawdź</button>
        )}
      </div>
      <p className="pi-mono muted text-xs">Maska 0xFFFF = jedynka w każdym wierszu; 0x0000 = zero w każdym wierszu.</p>
    </div>
  );
}

/* ───────── 5. Budowa bramek z NAND (zastępowanie) ───────── */

const NAND_BUILDS: { title: string; formula: string; steps: string[]; answer: string }[] = [
  {
    title: "NOT z jednej bramki NAND",
    formula: "Y = ¬A",
    steps: ["Połącz oba wejścia NAND tym samym sygnałem A.", "NAND(A, A) = ¬(A · A) = ¬A."],
    answer: "NAND(A, A)",
  },
  {
    title: "AND na dwóch NAND",
    formula: "Y = A · B",
    steps: ["Pierwsza NAND liczy ¬(A · B).", "Druga NAND z połączonymi wejściami neguje wynik: ¬¬(A · B) = A · B."],
    answer: "NAND( NAND(A, B), NAND(A, B) )",
  },
  {
    title: "OR na trzech NAND",
    formula: "Y = A + B",
    steps: ["Negujemy A: NAND(A, A) = ¬A.", "Negujemy B: NAND(B, B) = ¬B.", "Łączymy: NAND(¬A, ¬B) = ¬(¬A · ¬B) = A + B (prawo de Morgana)."],
    answer: "NAND( NAND(A,A), NAND(B,B) )",
  },
];

export function NandBuilder() {
  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><Sparkles size={15} aria-hidden="true" /> Zastępowanie bramek</p>
          <h3>Zbuduj AND, OR i NOT z samych NAND</h3>
          <p className="muted text-sm">NAND jest bramką uniwersalną — wystarczy jeden typ, aby zbudować każdą funkcję.</p>
        </div>
      </div>
      <div className="pi-nand-list">
        {NAND_BUILDS.map((item, index) => (
          <details key={item.title} className="pi-details" open={index === 0}>
            <summary>{item.title} <span className="pi-mono muted">{item.formula}</span></summary>
            <ol className="pi-steps">{item.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            <p className="pi-solution"><strong>Schemat:</strong> <span className="pi-mono">{item.answer}</span></p>
          </details>
        ))}
      </div>
      <p className="pi-hint"><Lightbulb size={15} aria-hidden="true" /> NAND sam w sobie robi AND i NOT. Każdy układ da się więc zbudować z jednego rodzaju bramki — tak projektuje się tanie układy scalone.</p>
    </div>
  );
}


