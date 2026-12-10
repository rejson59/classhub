"use client";

import { useState } from "react";
import { ArrowRight, BookOpen, Calculator, CheckCircle2, Clock3, RotateCcw, Sparkles } from "lucide-react";
import { MATH_EXAMPLES, MATH_QUESTIONS } from "@/lib/math-review";
import { Header } from "./ui";

const RULES = [
  { title: "Nierówności", text: "Mnożąc lub dzieląc obie strony przez liczbę ujemną, odwróć znak: < ↔ >, ≤ ↔ ≥.", example: "−5x < −15  →  x > 3" },
  { title: "Kolejność działań", text: "Najpierw nawiasy, potem potęgi, następnie mnożenie i dzielenie, na końcu dodawanie i odejmowanie.", example: "2/3 : 4 = 2/3 · 1/4 = 1/6" },
  { title: "Kwadrat różnicy", text: "Nie zapomnij o środkowym wyrazie: (a − b)² = a² − 2ab + b².", example: "(2x − 3)² = 4x² − 12x + 9" },
  { title: "Wartość bezwzględna", text: "Dla k > 0: |A| > k oznacza A < −k lub A > k. Dla |A| < k mamy −k < A < k.", example: "|2x − 1| > 6  →  2x − 1 < −6 lub 2x − 1 > 6" },
];

export default function MathReview() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const correct = MATH_QUESTIONS.filter((q, i) => answers[i] === q.answer).length;
  const answered = Object.keys(answers).length;

  return (
    <>
      <Header back="/" title="Matematyka" />
      <main className="math-page mx-auto w-full max-w-5xl px-4 pb-20 pt-6">
        <section className="math-hero" aria-labelledby="math-title">
          <div className="math-hero-copy">
            <span className="math-eyebrow"><Sparkles size={16} aria-hidden="true" /> Powtórka przed sprawdzianem</span>
            <h1 id="math-title">Matematyka.<br /><span>Na szybko, ale ze zrozumieniem.</span></h1>
            <p>Najważniejsze zasady i zadania z Twoich dwóch arkuszy: równania, nierówności, wartość bezwzględna i przedziały.</p>
            <div className="math-hero-actions">
              <a href="#zasady" className="math-primary">Zacznij powtórkę <ArrowRight size={18} aria-hidden="true" /></a>
              <a href="#quiz" className="math-secondary">Przejdź do quizu</a>
            </div>
          </div>
          <div className="math-hero-badge" aria-hidden="true"><Calculator size={30} /><span>Małe kroki,<br />pewny wynik.</span></div>
        </section>

        <nav className="math-nav" aria-label="Części powtórki">
          <a href="#zasady">1. Zasady</a><a href="#przedzialy">2. Przedziały</a><a href="#przyklady">3. Przykłady</a><a href="#quiz">4. Quiz</a>
        </nav>
        <p className="math-time"><Clock3 size={17} aria-hidden="true" /> Masz mało czasu? Przeczytaj zasady, zerknij na przykłady i rozwiąż quiz.</p>

        <section id="zasady" className="math-section" aria-labelledby="rules-title">
          <div className="math-section-header"><div><span>01 / ZAPAMIĘTAJ</span><h2 id="rules-title">Cztery zasady na start</h2><p>To one najczęściej ratują punkty.</p></div></div>
          <div className="math-rules">
            {RULES.map((rule, i) => <article className="math-rule" key={rule.title}>
              <div className="math-rule-num">{String(i + 1).padStart(2, "0")}</div>
              <h3>{rule.title}</h3><p>{rule.text}</p><div className="math-formula">{rule.example}</div>
            </article>)}
          </div>
        </section>

        <section id="przedzialy" className="math-section" aria-labelledby="intervals-title">
          <div className="math-section-header"><div><span>02 / PRZEDZIAŁY</span><h2 id="intervals-title">Suma, część wspólna i różnica</h2><p>Weźmy A = (−∞, 2] oraz B = (0, 8).</p></div></div>
          <div className="math-interval-card">
            <div className="math-interval-legend"><span><b>○</b> nawias ( ) = koniec nie należy</span><span><b>●</b> nawias [ ] = koniec należy</span></div>
            <div className="math-set-list">
              <div><strong>A ∪ B</strong><span>wszystko, co jest w A lub B</span><b>(−∞, 8)</b></div>
              <div><strong>A ∩ B</strong><span>to, co należy do obu</span><b>(0, 2]</b></div>
              <div><strong>A ∖ B</strong><span>z A usuwamy B</span><b>(−∞, 0]</b></div>
              <div><strong>B ∖ A</strong><span>z B usuwamy A</span><b>(2, 8)</b></div>
            </div>
            <p>Zero należy do A, ale nie do B, więc zostaje w A ∖ B. Dwa należy do obu, więc znika z B ∖ A. Przy ±∞ nawias zawsze jest otwarty.</p>
          </div>
        </section>

        <section id="przyklady" className="math-section" aria-labelledby="examples-title">
          <div className="math-section-header"><div><span>03 / KROK PO KROKU</span><h2 id="examples-title">Przykłady z arkuszy</h2><p>Spróbuj samodzielnie, a potem rozwiń rozwiązanie.</p></div><BookOpen size={26} aria-hidden="true" /></div>
          <div className="math-examples">
            {MATH_EXAMPLES.map((item, i) => <details className="math-example" key={item.expression}>
              <summary><span className="math-example-number">{String(i + 1).padStart(2, "0")}</span><span className="math-example-main"><span>{item.title}</span><strong>{item.expression}</strong></span><span className="math-example-open" aria-hidden="true">+</span></summary>
              <div className="math-example-body"><ol>{item.steps.map((step) => <li key={step}>{step}</li>)}</ol><p className="math-result"><CheckCircle2 size={18} aria-hidden="true" /><span><strong>Wynik:</strong> {item.result}</span></p>{item.note && <p className="math-note">{item.note}</p>}</div>
            </details>)}
          </div>
        </section>

        <section id="quiz" className="math-section" aria-labelledby="math-quiz-title">
          <div className="math-section-header"><div><span>04 / SPRAWDŹ SIĘ</span><h2 id="math-quiz-title">Szybki quiz</h2><p>8 pytań. Wybierz odpowiedzi i sprawdź wyjaśnienia.</p></div></div>
          <form className="math-quiz" onSubmit={(e) => { e.preventDefault(); setChecked(true); }}>
            {MATH_QUESTIONS.map((question, i) => <fieldset key={question.prompt} className="math-question">
              <legend><span>{String(i + 1).padStart(2, "0")}</span>{question.prompt}</legend>
              <div className="math-options">{question.options.map((option, j) => <label key={option} className={`math-option ${checked && j === question.answer ? "is-correct" : checked && answers[i] === j ? "is-wrong" : ""}`}>
                <input type="radio" name={`math-${i}`} value={j} checked={answers[i] === j} onChange={() => setAnswers((previous) => ({ ...previous, [i]: j }))} disabled={checked} />
                <span>{option}</span>{checked && j === question.answer && <strong>Poprawna</strong>}
              </label>)}</div>
              {checked && <p className="math-explanation"><strong>{answers[i] === question.answer ? "Dobrze! " : "Sprawdź: "}</strong>{question.explanation}</p>}
            </fieldset>)}
            <div className="math-quiz-footer">
              <div aria-live="polite">{checked ? <><strong>Twój wynik: {correct}/{MATH_QUESTIONS.length}</strong><p>Przejrzyj wyjaśnienia i wróć do trudniejszych przykładów.</p></> : <><strong>Odpowiedzi: {answered}/{MATH_QUESTIONS.length}</strong><p>Zaznacz jedną odpowiedź w każdym pytaniu.</p></>}</div>
              {checked ? <button type="button" className="math-primary" onClick={() => { setAnswers({}); setChecked(false); }}><RotateCcw size={18} /> Rozwiąż ponownie</button> : <button type="submit" className="math-primary" disabled={answered !== MATH_QUESTIONS.length}>Sprawdź odpowiedzi <ArrowRight size={18} /></button>}
            </div>
            <p className="math-quiz-privacy">Quiz jest ćwiczeniem — wynik pozostaje na tej stronie do odświeżenia.</p>
          </form>
        </section>
      </main>
    </>
  );
}
