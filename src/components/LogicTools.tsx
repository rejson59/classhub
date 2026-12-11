"use client";

import { useState } from "react";
import { CheckCircle2, CircuitBoard, Cpu, Info, Table2, TriangleAlert, Wand2 } from "lucide-react";
import {
  CIRCUITS,
  GATE_MAP,
  GATES,
  FULL_MASK,
  TABLE_VARIABLES,
  canonicalSop,
  circuitTruthTable,
  evalGate,
  gateExpression,
  maskFromRows,
  maskToHex,
  maskToRows,
  parseExpression,
  simulateCircuit,
  truthRowsForMask,
  variablesInExpression,
  type CircuitDefinition,
  type GateKind,
} from "@/lib/logic";

const COMBINATIONS = [
  [0, 0],
  [0, 1],
  [1, 0],
  [1, 1],
] as const;

export function GateTable({ gates, title }: { gates?: GateKind[]; title?: string }) {
  const filtered = gates ? GATES.filter((gate) => gates.includes(gate.kind)) : GATES;
  // An unknown subset should never hide the tables the reader came for.
  const shown = filtered.length > 0 ? filtered : GATES;
  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><Cpu size={15} aria-hidden="true" /> Tablice prawdy</p>
          <h3>{title ?? "Wszystkie bramki w jednym miejscu"}</h3>
          <p className="muted text-sm">
            Tablica dwuwejściowa ma 4 wiersze: 00, 01, 10, 11. Dla NOT liczy się tylko A.
          </p>
        </div>
      </div>
      <div className="pi-gate-grid">
        {shown.map((gate) => (
          <article className="pi-gate-card" key={gate.kind} style={{ "--gate": gate.color } as React.CSSProperties}>
            <div className="pi-gate-head">
              <GateChip kind={gate.kind} size="lg" />
              <div>
                <h4>{gate.name}</h4>
                <p className="pi-mono">{gate.expression}</p>
              </div>
            </div>
            <p className="muted text-sm">{gate.short}</p>
            <table className="pi-truth">
              <caption className="sr-only">Tablica prawdy bramki {gate.kind}</caption>
              <thead>
                <tr><th scope="col">A</th><th scope="col">B</th><th scope="col">Y</th></tr>
              </thead>
              <tbody>
                {COMBINATIONS.map(([a, b]) => {
                  const y = evalGate(gate.kind, a, b);
                  // NOT has a single input, so its table has only two meaningful rows.
                  if (gate.kind === "NOT" && b === 1) return null;
                  return (
                    <tr key={`${a}${b}`}>
                      <td>{a}</td>
                      <td>{gate.kind === "NOT" ? "–" : b}</td>
                      <td className={y === 1 ? "is-one" : "is-zero"}>{y}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="pi-gate-example">{gate.example}</p>
            <p className="pi-note">{gate.note}</p>
          </article>
        ))}
      </div>
      <div className="pi-gate-calculator-block">
        <h4>Oblicz pojedynczą bramkę</h4>
        <SingleGateCalculator />
      </div>
    </div>
  );
}

function GateChip({ kind, size = "md" }: { kind: GateKind; size?: "md" | "lg" }) {
  return (
    <span className={`pi-gate-chip ${size === "lg" ? "is-lg" : ""}`} aria-hidden="true">
      {kind}
    </span>
  );
}

function SingleGateCalculator() {
  const [kind, setKind] = useState<GateKind>("AND");
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const gate = GATE_MAP[kind];
  const y = evalGate(kind, a, b);
  return (
    <div className="pi-gate-calculator">
      <div className="pi-toggle-row">
        <label className="pi-field">
          <span>Bramka</span>
          <select className="pi-select" value={kind} onChange={(event) => setKind(event.target.value as GateKind)}>
            {GATES.map((item) => <option key={item.kind} value={item.kind}>{item.name}</option>)}
          </select>
        </label>
        <BitToggle label="A" value={a} onChange={setA} />
        {kind !== "NOT" && <BitToggle label="B" value={b} onChange={setB} />}
      </div>
      <p className="pi-expression-readout" aria-live="polite">
        <span>{gateExpression(kind, "A", "B")}</span>
        <span>=</span>
        <strong>{kind === "NOT" ? `¬${a}` : `${a}${kind === "OR" || kind === "NOR" ? "+" : kind === "XOR" || kind === "XNOR" ? "⊕" : "·"}${b}`}</strong>
        <span>=</span>
        <strong className={y === 1 ? "is-one" : "is-zero"}>{y}</strong>
      </p>
      <p className="muted text-sm">{gate.rule}</p>
    </div>
  );
}

function BitToggle({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={value === 1}
      aria-label={`Wejście ${label}`}
      className={`pi-bit-toggle ${value === 1 ? "is-on" : ""}`}
      onClick={() => onChange(value === 1 ? 0 : 1)}
    >
      <span>{label}</span>
      <b>{value}</b>
    </button>
  );
}

export function CircuitSimulator({ circuitId = "sumator" }: { circuitId?: string }) {
  const circuit = CIRCUITS.find((item) => item.id === circuitId) ?? CIRCUITS[0];
  return <CircuitPanel circuit={circuit} />;
}

function CircuitPanel({ circuit }: { circuit: CircuitDefinition }) {
  const [inputs, setInputs] = useState<Record<string, number>>(
    Object.fromEntries(circuit.variables.map((variable) => [variable, 0])),
  );
  const row = simulateCircuit(circuit, inputs);
  const table = circuitTruthTable(circuit);
  const steps = circuit.gates.map((gate) => {
    const a = row.values[gate.left] ?? 0;
    const b = gate.right ? row.values[gate.right] ?? 0 : 0;
    return { gate, a, b, y: row.values[gate.id] ?? 0 };
  });

  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><CircuitBoard size={15} aria-hidden="true" /> Symulator układu</p>
          <h3>{circuit.title}</h3>
          <p className="muted text-sm">{circuit.description}</p>
        </div>
      </div>
      <div className="pi-circuit-layout">
        <div className="pi-circuit-inputs">
          {circuit.variables.map((variable) => (
            <BitToggle
              key={variable}
              label={variable.toUpperCase()}
              value={row.inputs[variable] ?? 0}
              onChange={(next) => setInputs((previous) => ({ ...previous, [variable]: next }))}
            />
          ))}
        </div>
        <div className="pi-circuit-outputs" aria-live="polite">
          {circuit.outputs.map((output) => {
            const value = row.outputs[output.id] ?? 0;
            return (
              <div key={output.id} className={`pi-output ${value === 1 ? "is-on" : ""}`}>
                <span>{output.label}</span>
                <strong>{value}</strong>
              </div>
            );
          })}
        </div>
      </div>
      <div className="pi-signal-list">
        {steps.map(({ gate, a, b, y }) => (
          <div key={gate.id} className={`pi-signal ${y === 1 ? "is-on" : ""}`}>
            <GateChip kind={gate.kind} />
            <code>{gate.label}</code>
            <span className="pi-signal-calc">
              {gate.kind === "NOT" ? `¬${a} = ${y}` : `${a} ${gate.kind === "AND" || gate.kind === "NAND" ? "·" : gate.kind === "OR" || gate.kind === "NOR" ? "+" : "⊕"} ${b} = ${y}`}
            </span>
          </div>
        ))}
      </div>
      <p className="pi-hint"><Info size={15} aria-hidden="true" /> {circuit.usage}</p>
      <details className="pi-details">
        <summary>Pełna tablica prawdy układu ({table.length} wierszy)</summary>
        <div className="pi-table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                {circuit.variables.map((variable) => <th key={variable}>{variable.toUpperCase()}</th>)}
                {circuit.gates.map((gate) => <th key={gate.id} className="muted">{gate.id.toUpperCase()}</th>)}
              </tr>
            </thead>
            <tbody>
              {table.map((tableRow, index) => (
                <tr key={index}>
                  {circuit.variables.map((variable) => <td key={variable}>{tableRow.inputs[variable]}</td>)}
                  {circuit.gates.map((gate) => (
                    <td key={gate.id} className={tableRow.values[gate.id] === 1 ? "pi-num" : "muted"}>{tableRow.values[gate.id]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

export function TruthTableExplorer() {
  const [checked, setChecked] = useState<boolean[]>(() => maskToRows(parseExpression("a · b")));
  const mask = maskFromRows(checked);
  const ones = checked.filter(Boolean).length;
  const inputLabel = TABLE_VARIABLES.map((variable) => variable.toUpperCase()).join(" ");
  const toggle = (index: number) =>
    setChecked((previous) => previous.map((value, position) => (position === index ? !value : value)));
  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><Table2 size={15} aria-hidden="true" /> Eksplorator tablic</p>
          <h3>Zbuduj własną tablicę prawdy</h3>
          <p className="muted text-sm">
            Klikaj pola w kolumnie Y, aby ustawić wynik dla każdej kombinacji, a potem zobacz postać alternatywno-koniunkcyjną (DNF).
          </p>
        </div>
        <button type="button" className="btn btn-ghost pi-small-btn" onClick={() => setChecked(maskToRows(parseExpression("a · b")))}>
          Reset
        </button>
      </div>
      <div className="pi-table-wrap pi-explorer">
        <table className="tbl">
          <caption className="sr-only">Edytowalna tablica prawdy dla czterech zmiennych A, B, C, D</caption>
          <thead>
            <tr>
              <th scope="col">#</th>
              {TABLE_VARIABLES.map((variable) => <th key={variable} scope="col">{variable.toUpperCase()}</th>)}
              <th scope="col">Y</th>
            </tr>
          </thead>
          <tbody>
            {checked.map((value, index) => (
              <tr key={index} className={value ? "is-on" : ""}>
                <td className="muted">{index + 1}</td>
                {TABLE_VARIABLES.map((variable, position) => (
                  <td key={variable} className="pi-mono">{(index >> (3 - position)) & 1}</td>
                ))}
                <td>
                  <button
                    type="button"
                    className={`pi-truth-toggle ${value ? "is-one" : "is-zero"}`}
                    aria-pressed={value}
                    aria-label={`Wiersz ${index + 1}: ustaw Y na ${value ? 0 : 1}`}
                    onClick={() => toggle(index)}
                  >
                    {value ? 1 : 0}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pi-explorer-summary">
        <p>Tabela ma {inputLabel.split(" ").length} zmienne, więc {checked.length} wierszy i {ones} {ones === 1 ? "jedynkę" : "jedynki"}.</p>
        <p className="pi-mono">DNF: {canonicalSop(mask)}</p>
        <p className="pi-mono muted">Maski: {maskToHex(mask)} · {mask.toString(2).padStart(16, "0")}</p>
      </div>
      <p className="pi-hint"><TriangleAlert size={15} aria-hidden="true" /> Kolejność wierszy jest ustalona: 0000, 0001, 0010… Zmieniaj tylko kolumnę Y, tak jak w zadaniach.</p>
    </div>
  );
}

export function ExpressionCalculator() {
  const [input, setInput] = useState("a · b + ¬a · c");
  const [submitted, setSubmitted] = useState("a · b + ¬a · c");
  let mask: number | null = null;
  let error: string | null = null;
  try {
    mask = parseExpression(submitted);
  } catch (parseError) {
    error = parseError instanceof Error ? parseError.message : "Nie udało się odczytać wyrażenia.";
  }
  const variables = variablesInExpression(submitted);
  const rows = mask === null ? [] : truthRowsForMask(mask, variables);
  const isTautology = mask === FULL_MASK;
  const isContradiction = mask === 0;

  return (
    <div className="pi-tool card p-5 md:p-6">
      <div className="pi-tool-head">
        <div>
          <p className="pi-eyebrow"><Wand2 size={15} aria-hidden="true" /> Oblicz wyrażenie</p>
          <h3>Sprawdź tablicę prawdy i uproszczenie</h3>
          <p className="muted text-sm">
            Użyj liter a–d, nawiasów oraz symboli · (AND), + (OR), ⊕ (XOR) i ¬ (NOT). Możesz też pisać ∧, ∨, &amp;, |, ~, !, a mnożenie implied, np. „ab + cd”.
          </p>
        </div>
      </div>
      <form
        className="pi-expression-form"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(input);
        }}
      >
        <label className="pi-field pi-field-grow">
          <span>Wyrażenie logiczne</span>
          <input
            className="input pi-expression-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            spellCheck={false}
            autoComplete="off"
            placeholder="np. ¬(a · b) + c"
            aria-describedby="expression-help"
          />
        </label>
        <button type="submit" className="btn btn-primary">Oblicz</button>
      </form>
      <p id="expression-help" className="pi-privacy">
        Wzory próbne: <button type="button" className="pi-example-link" onClick={() => { setInput("¬(a · b)"); setSubmitted("¬(a · b)"); }}>¬(a · b)</button>
        {" · "}
        <button type="button" className="pi-example-link" onClick={() => { setInput("a ⊕ b"); setSubmitted("a ⊕ b"); }}>a ⊕ b</button>
        {" · "}
        <button type="button" className="pi-example-link" onClick={() => { setInput("a + ¬a"); setSubmitted("a + ¬a"); }}>a + ¬a</button>
        {" · "}
        <button type="button" className="pi-example-link" onClick={() => { setInput("ab + a¬b"); setSubmitted("ab + a¬b"); }}>ab + a¬b</button>
      </p>
      {error ? (
        <p className="pi-error" role="alert"><TriangleAlert size={17} aria-hidden="true" /> {error}</p>
      ) : (
        mask !== null && (
          <>
            <div className="pi-expression-results">
              <div>
                <span>Zmienne</span>
                <strong>{variables.length ? variables.map((variable) => variable.toUpperCase()).join(", ") : "brak (stała)"}</strong>
              </div>
              <div>
                <span>Wiersze</span>
                <strong>{rows.length}</strong>
              </div>
              <div>
                <span>Jedynki</span>
                <strong>{rows.filter((row) => row.value === 1).length} / {rows.length}</strong>
              </div>
              <div>
                <span>Maska</span>
                <strong className="pi-mono">{maskToHex(mask)}</strong>
              </div>
            </div>
            <div className="pi-table-wrap pi-expression-table">
              <table className="tbl">
                <caption className="sr-only">Tablica prawdy wyrażenia {submitted}</caption>
                <thead>
                  <tr>
                    <th>#</th>
                    {variables.map((variable) => <th key={variable}>{variable.toUpperCase()}</th>)}
                    <th>Y</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, index) => (
                    <tr key={index} className={row.value ? "is-on" : ""}>
                      <td className="muted">{index + 1}</td>
                      {row.inputs.map((bit, position) => <td key={position} className="pi-mono">{bit}</td>)}
                      <td className={row.value ? "pi-num" : "muted"}>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`pi-verdict ${isTautology ? "is-good" : ""}`}>
              {isTautology && <><CheckCircle2 size={16} aria-hidden="true" /> To tautologia — wynik jest jedynką w każdym wierszu.</>}
              {isContradiction && <>To sprzeczność — wynik jest zerem w każdym wierszu.</>}
              {!isTautology && !isContradiction && <>Postać alternatywno-koniunkcyjna (dla czterech zmiennych): <span className="pi-mono">{canonicalSop(mask)}</span></>}
            </p>
            <details className="pi-details">
              <summary>Pełna maska binarna (16 bitów)</summary>
              <p className="pi-mono pi-mask">{maskToHex(mask)} = {mask.toString(2).padStart(16, "0")}</p>
              <p className="muted text-sm">Bit po bicie odpowiada wierszom 0000…1111. Ta sama maska przy dwóch różnych zapisach oznacza równe funkcje — to dowód poprawności uproszczenia.</p>
            </details>
          </>
        )
      )}
      <p className="pi-privacy">Obliczenia wykonują się lokalnie w przeglądarce.</p>
    </div>
  );
}
