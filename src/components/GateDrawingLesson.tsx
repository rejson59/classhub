"use client";

import { useId, useState } from "react";
import { DRAWING_EXAMPLES, drawingValues, layoutDrawing, type DrawingExample, type DrawingGate } from "@/lib/gate-drawing";

function GateShape({ gate }: { gate: DrawingGate }) {
  if (gate === "NOT") return <><path d="M -30 -24 L 22 0 L -30 24 Z" /><circle cx="29" cy="0" r="6" /></>;
  if (gate === "AND") return <path d="M -34 -25 H 5 C 43 -25 43 25 5 25 H -34 Z" />;
  return <path d="M -36 -25 Q 6 -25 35 0 Q 6 25 -36 25 Q -15 0 -36 -25 Z" />;
}

function CircuitDrawing({ example, stage, values }: { example: DrawingExample; stage: number; values?: Record<string, number> }) {
  const titleId = useId();
  const { nodes, root, width, height } = layoutDrawing(example);
  const visible = (step?: number) => step === undefined || step < stage;
  return <div className="pi-drawing-scroll" tabIndex={0} role="region" aria-label="Schemat bramek — przewiń w poziomie na małym ekranie">
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-labelledby={titleId} className="pi-drawing-svg">
      <title id={titleId}>{`${example.expression}. ${stage} z ${example.steps.length} bramek. ${example.steps.slice(0, stage).map(step => `${step.expression}, bramka ${step.gate}`).join("; ")}`}</title>
      {nodes.flatMap(node => node.children.map((child, index) => {
        const targetY = node.y + (node.children.length === 1 ? 0 : index === 0 ? -12 : 12);
        const gate = example.steps[node.step!].gate;
        const targetX = node.x - (gate === "OR" ? 29 : gate === "NOT" ? 30 : 34);
        const fromX = child.x + (child.step === undefined ? 14 : 35);
        const bendX = node.x - 65 - index * 12;
        const active = visible(node.step) && visible(child.step);
        return <path key={`${node.key}-${child.key}`} d={`M ${fromX} ${child.y} H ${bendX} V ${targetY} H ${targetX}`} className={`pi-drawing-wire ${active ? "is-visible" : ""}`} />;
      }))}
      {nodes.map(node => {
        if (node.step === undefined) return <g key={node.key}><text x={node.x} y={node.y + 6} textAnchor="middle" className="pi-drawing-input">{node.ref}</text>{values && <text x={node.x} y={node.y + 25} textAnchor="middle" className="pi-drawing-value">{values[node.ref]}</text>}</g>;
        const step = example.steps[node.step];
        const shown = visible(node.step);
        return <g key={node.key} transform={`translate(${node.x} ${node.y})`} className={shown ? "pi-drawing-gate" : "pi-drawing-placeholder"}>
          {shown ? <><GateShape gate={step.gate} /><text x="0" y="5" textAnchor="middle" className={`pi-drawing-gate-label ${step.gate === "NOT" ? "is-not" : ""}`}>{step.gate}</text><text x="0" y="-36" textAnchor="middle" className="pi-drawing-step-label">{node.step + 1}. {step.id}</text>{values && <text x="43" y="-9" className="pi-drawing-value">{values[step.id]}</text>}</> : <><rect x="-35" y="-25" width="70" height="50" rx="8" /><text x="0" y="5" textAnchor="middle">?</text></>}
        </g>;
      })}
      <g className={stage === example.steps.length ? "pi-drawing-output" : "pi-drawing-placeholder"}><path d={`M ${root.x + 35} ${root.y} H ${root.x + 83}`} className="pi-drawing-wire is-visible" /><text x={root.x + 92} y={root.y + 5} className="pi-drawing-input">Y</text></g>
    </svg>
  </div>;
}

export function GateDrawingWalkthrough() {
  const [selected, setSelected] = useState(0);
  const [stage, setStage] = useState(0);
  const [inputs, setInputs] = useState<Record<string, number>>({ A: 1, B: 0, C: 1, D: 0 });
  const example = DRAWING_EXAMPLES[selected];
  const complete = stage === example.steps.length;
  const values = drawingValues(example, inputs);
  return <section className="pi-tool card p-5 md:p-6" aria-labelledby="drawing-walkthrough-title">
    <div className="pi-tool-head"><div><p className="pi-eyebrow">Weź kartkę i rysuj razem ze mną</p><h3 id="drawing-walkthrough-title">Od wzoru do schematu — krok po kroku</h3><p className="muted">Wybierz przykład. Każdy krok dodaje jedną bramkę i jej przewody. Sygnał płynie od lewej do prawej.</p></div></div>
    <label className="pi-field"><span>Przykład do narysowania</span><select className="pi-select" value={selected} onChange={event => { setSelected(Number(event.target.value)); setStage(0); }}>{DRAWING_EXAMPLES.map((item, i) => <option key={item.id} value={i}>{i + 1}. {item.expression} — {item.title}</option>)}</select></label>
    <p className="pi-drawing-formula">{example.expression}</p>
    <p className="muted text-sm">Tak możesz mi to napisać: <code>{example.typed}</code></p>
    <CircuitDrawing example={example} stage={stage} values={complete ? values : undefined} />
    <div className="pi-hero-actions"><button type="button" className="pi-primary" disabled={complete} onClick={() => setStage(value => value + 1)}>{stage === 0 ? "Narysuj pierwszą bramkę" : "Następny krok"}</button><button type="button" className="pi-secondary" disabled={stage === 0} onClick={() => setStage(value => value - 1)}>Cofnij krok</button><button type="button" className="pi-secondary" onClick={() => setStage(example.steps.length)}>Pokaż cały schemat</button></div>
    <div className="pi-drawing-instruction" role="status"><strong>Krok {stage}/{example.steps.length}</strong><p>{stage === 0 ? "Zapisz wzór, wypisz wejścia po lewej i zostaw miejsce na Y po prawej. Szare pola to miejsca na przyszłe bramki — jeszcze ich nie przerysowuj." : example.steps[stage - 1].instruction}</p></div>
    {stage > 0 && <ol className="pi-drawing-steps">{example.steps.slice(0, stage).map(step => <li key={step.id}><code>{step.expression}</code> — {step.gate}; wejścia: {step.inputs.join(", ")}; wyjście: {step.id}.</li>)}</ol>}
    {complete && <div className="pi-drawing-check"><p><strong>Sprawdź gotowy układ.</strong> Zmień wejścia i prześledź wartości W1, W2… na rysunku.</p><div className="pi-toggle-row">{example.variables.map(variable => <button type="button" key={variable} className={`pi-bit-toggle ${inputs[variable] ? "is-on" : ""}`} aria-label={`Wejście ${variable}: ${inputs[variable]}`} aria-pressed={Boolean(inputs[variable])} onClick={() => setInputs(previous => ({ ...previous, [variable]: previous[variable] ? 0 : 1 }))}><span>{variable}</span><b>{inputs[variable]}</b></button>)}</div><p className="pi-expression-readout" role="status">Wyjście Y = <strong>{values.Y}</strong></p><p className="muted">{example.tip}</p></div>}
    <p className="muted mt-3 text-sm">W1, W2… to tylko nazwy przewodów (wyników pośrednich), nie dodatkowe bramki. Nazwy AND/OR/NOT wewnątrz symboli są pomocą do nauki.</p>
  </section>;
}

const PRACTICE: DrawingExample = {
  id: "practice", title: "Spróbuj samodzielnie", expression: "Y = ¬(A + B) · C", typed: "Y = (NOT (A OR B)) AND C", variables: ["A", "B", "C"],
  steps: [
    { id: "W1", gate: "OR", inputs: ["A", "B"], expression: "W1 = A + B", instruction: "Najpierw nawias: OR dla A i B." },
    { id: "W2", gate: "NOT", inputs: ["W1"], expression: "W2 = ¬W1", instruction: "NOT odwraca wynik całego OR." },
    { id: "Y", gate: "AND", inputs: ["W2", "C"], expression: "Y = W2 · C", instruction: "Na końcu AND łączy W2 z C." },
  ], tip: "Trzy podstawowe bramki; pierwsze dwie można też zastąpić jednym NOR.",
};

export function GateDrawingPractice() {
  const [answers, setAnswers] = useState(["", "", ""]);
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);
  const correct = answers.every((answer, index) => answer === PRACTICE.steps[index].gate);
  return <section className="pi-tool card p-5 md:p-6" aria-labelledby="drawing-practice-title">
    <div className="pi-tool-head"><div><p className="pi-eyebrow">Twoja kolej</p><h3 id="drawing-practice-title">Narysuj układ na kartce</h3><p className="muted">Użyj osobnych AND, OR i NOT. Narysuj poniższy wzór bez podglądania rozwiązania, a potem wybierz bramki w trzech krokach.</p></div></div>
    <p className="pi-drawing-formula">{PRACTICE.expression}</p>
    {["1. W1 z wejść A i B", "2. W2 z jednego wejścia W1", "3. Y z wejść W2 i C"].map((label, index) => <label className="pi-field" key={label}><span>{label}</span><select className="pi-select" value={answers[index]} onChange={event => { setAnswers(previous => previous.map((value, i) => i === index ? event.target.value : value)); setChecked(false); }}>{["", "AND", "OR", "NOT"].map(value => <option key={value} value={value}>{value || "Wybierz bramkę"}</option>)}</select></label>)}
    <div className="pi-hero-actions"><button type="button" className="pi-primary" disabled={answers.some(value => !value)} onClick={() => setChecked(true)}>Sprawdź bramki</button><button type="button" className="pi-secondary" aria-expanded={show} onClick={() => setShow(value => !value)}>{show ? "Ukryj schemat rozwiązania" : "Porównaj ze schematem rozwiązania"}</button></div>
    {checked && <p role="status" className={correct ? "pi-drawing-success" : "pi-error"}>{correct ? "Dobrze: OR → NOT → AND. Teraz porównaj również przewody na swojej kartce." : "Jeszcze nie. W nawiasie jest +, więc zacznij od OR. Negacja stoi przed całym nawiasem, a ostatnim działaniem jest iloczyn z C."}</p>}
    {show && <><CircuitDrawing example={PRACTICE} stage={3} /><ol className="pi-drawing-steps">{PRACTICE.steps.map(step => <li key={step.id}><code>{step.expression}</code> — {step.instruction}</li>)}</ol><p className="muted">{PRACTICE.tip} Strona sprawdza wybrane bramki, nie analizuje rysunku na kartce. Sprawdź samodzielnie, czy C omija OR i NOT oraz trafia bezpośrednio do końcowego AND.</p></>}
  </section>;
}
