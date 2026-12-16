const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

function loadTs(path) {
  const js = ts.transpileModule(fs.readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const loaded = { exports: {} };
  new Function("exports", "module", js)(loaded.exports, loaded);
  return loaded.exports;
}

const bases = loadTs("src/lib/number-systems.ts");
const course = loadTs("src/lib/number-systems-course.ts");
const logic = loadTs("src/lib/logic.ts");
const logicCourse = loadTs("src/lib/logic-course.ts");

test("every conversion round-trips in all base pairs and matches positional expansion", () => {
  const values = [0, 1, 2, 7, 8, 9, 10, 15, 16, 44, 53, 100, 255, 256, 1024, 4095, 65535];
  for (const value of values) {
    for (const base of bases.BASE_ORDER) {
      const text = bases.toBase(value, base);
      assert.equal(bases.parseInBase(text, base), value, `${value} in base ${base}`);
      for (const target of bases.BASE_ORDER) {
        const converted = bases.convertBase(text, base, target);
        assert.equal(bases.parseInBase(converted, target), value, `${text}(${base}) -> base ${target}`);
      }
      const places = bases.placeDigits(text, base);
      assert.equal(
        places.reduce((sum, place) => sum + place.product, 0),
        value,
      );
    }
  }
});

test("input parsing accepts prefixes, spaces, lowercase hex and rejects invalid digits", () => {
  assert.equal(bases.parseInBase("0b1011", 2), 11);
  assert.equal(bases.parseInBase("0xFF", 16), 255);
  assert.equal(bases.parseInBase("0o17", 8), 15);
  assert.equal(bases.parseInBase("1 011 011", 2), 91);
  assert.equal(bases.parseInBase("2af", 16), 687);
  assert.equal(bases.parseInBase("102", 2), null);
  assert.equal(bases.parseInBase("89", 8), null);
  assert.equal(bases.parseInBase("A1", 10), null);
  assert.equal(bases.findInvalidDigit("102", 2), "2");
  assert.equal(bases.isAnswerCorrect(" 0x2aF ", "2AF", 16), true);
  assert.equal(bases.isAnswerCorrect("42", "2A", 16), false);
});

test("division and grouping helpers produce classroom-ready steps", () => {
  assert.deepEqual(
    bases.divisionSteps(13, 2).map((row) => row.digit),
    ["1", "0", "1", "1"],
  );
  assert.equal(bases.convertBase("13", 10, 2), "1101");
  assert.deepEqual(bases.groupDigits("11001", 4), {
    padded: "00011001",
    groups: ["0001", "1001"],
  });
  assert.deepEqual(bases.groupDigits("101101", 3), { padded: "101101", groups: ["101", "101"] });
  assert.equal(bases.convertBase("11001", 2, 16), "19");
  assert.equal(bases.convertBase("101101", 2, 8), "55");
  assert.equal(bases.placeExpansion("1011", 2), "1·2³ + 0·2² + 1·2¹ + 1·2⁰ = 11");
  assert.ok(bases.conversionSteps("2AF", 16, 10).length >= 2);
  assert.ok(bases.conversionSteps("101101", 2, 16)[0].includes("grupy po 4"));
});

test("every number lesson has a self-checking exercise and a valid quiz", () => {
  assert.equal(course.NUMBER_LESSONS.length, 6);
  assert.equal(new Set(course.NUMBER_LESSONS.map((lesson) => lesson.id)).size, 6);
  for (const lesson of course.NUMBER_LESSONS) {
    assert.ok(lesson.goals.length >= 3 && lesson.sections.length >= 3);
    assert.ok(lesson.examples.length >= 3);
    const { input, answer, from, to } = lesson.exercise;
    assert.equal(bases.convertBase(input, from, to), answer, lesson.id);
    assert.equal(bases.parseInBase(answer, to) !== null, true);
    assert.ok(lesson.exercise.hint && lesson.exercise.prompt);
    for (const example of lesson.examples) {
      assert.equal(bases.parseInBase(example.binary, 2), example.decimal);
      assert.equal(bases.parseInBase(example.octal, 8), example.decimal);
      assert.equal(bases.parseInBase(example.hex, 16), example.decimal);
    }
    assert.ok(lesson.quiz.length >= 4);
    for (const question of lesson.quiz) {
      assert.ok(question.answer >= 0 && question.answer < question.options.length);
      assert.equal(new Set(question.options).size, question.options.length);
      assert.ok(question.explanation);
    }
  }
  assert.equal(course.NUMBER_PROGRESS_KEY.includes("number"), true);
});

test("all logic gates follow their truth tables", () => {
  const expected = {
    AND: "0001",
    OR: "0111",
    NOT: "1100",
    NAND: "1110",
    NOR: "1000",
    XOR: "0110",
    XNOR: "1001",
  };
  for (const gate of logic.GATES) {
    const bits = [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ]
      .map(([a, b]) => logic.evalGate(gate.kind, a, b))
      .join("");
    assert.equal(bits, expected[gate.kind], gate.kind);
    assert.ok(gate.name && gate.rule && gate.expression);
  }
});

test("the expression parser respects precedence, brackets and de Morgan's laws", () => {
  const hex = (input) => logic.maskToHex(logic.parseExpression(input));
  assert.equal(hex("a+b·c"), hex("a + (b·c)"));
  assert.equal(hex("(a+b)·c"), hex("(a + b) c"));
  assert.equal(hex("¬(a·b)"), hex("¬a + ¬b"));
  assert.equal(hex("¬(a+b)"), hex("¬a·¬b"));
  assert.equal(hex("a+a·b"), hex("a"));
  assert.equal(hex("¬¬(a+b)"), hex("a+b"));
  assert.equal(hex("ab + a¬b"), hex("a"));
  assert.equal(hex("a ∧ b"), hex("a·b"));
  assert.equal(hex("~a | b"), hex("¬a + b"));
  assert.equal(hex("a^b"), hex("a⊕b"));
  assert.equal(hex("a + ¬a"), "0xFFFF");
  assert.equal(hex("a · ¬a"), "0x0000");
  assert.throws(() => logic.parseExpression("a +"), /operandu/);
  assert.throws(() => logic.parseExpression("(a + b"), /nawiasu/);
  assert.throws(() => logic.parseExpression("a + e"), /Nieznany znak/);
  assert.equal(
    logic.canonicalSop(logic.parseExpression("a·b")),
    "a·b·¬c·¬d + a·b·¬c·d + a·b·c·¬d + a·b·c·d",
  );
  assert.equal(logic.canonicalSop(logic.FULL_MASK), "1");
  assert.equal(logic.canonicalSop(0), "0");
});

test("truth rows shrink to the variables actually used", () => {
  const mask = logic.parseExpression("a·c");
  const rows = logic.truthRowsForMask(mask, ["a", "c"]);
  assert.equal(rows.length, 4);
  assert.deepEqual(rows.map((row) => row.value), [0, 0, 0, 1]);
  assert.deepEqual(logic.variablesInExpression("¬b + d"), ["b", "d"]);
  assert.equal(logic.isLogicAnswerCorrect("1", "1"), true);
  assert.equal(logic.isLogicAnswerCorrect("0", "1"), false);
  assert.equal(logic.isLogicAnswerCorrect("a", "A"), true);
  assert.equal(logic.isLogicAnswerCorrect("a·(a+b)", "a"), true);
});

test("circuits compute real adder arithmetic and the alarm truth table", () => {
  const adder = logic.CIRCUITS.find((circuit) => circuit.id === "sumator");
  for (const a of [0, 1]) {
    for (const b of [0, 1]) {
      for (const cin of [0, 1]) {
        const row = logic.simulateCircuit(adder, { a, b, cin });
        assert.equal(row.outputs.cout * 2 + row.outputs.s, a + b + cin);
      }
    }
  }
  const alarm = logic.CIRCUITS.find((circuit) => circuit.id === "alarm");
  for (const row of logic.circuitTruthTable(alarm)) {
    const anyPair = (row.inputs.a && row.inputs.b) || (row.inputs.c && row.inputs.d);
    assert.equal(row.outputs.y, anyPair ? 0 : 1);
  }
});

test("expressions with concrete values evaluate with logical precedence", () => {
  assert.equal(logic.evaluateExpression("1 · (0 + 1)"), 1);
  assert.equal(logic.evaluateExpression("1 ∧ 0"), 0);
  assert.equal(logic.evaluateExpression("¬(1 · 1)"), 0);
  assert.equal(logic.evaluateExpression("0 ∨ 1"), 1);
  assert.throws(() => logic.evaluateExpression("A + 1"), /tylko 0, 1/);
  assert.equal(logic.classifyExpression("a + ¬a"), "tautology");
  assert.equal(logic.classifyExpression("a · ¬a"), "contradiction");
  assert.equal(logic.classifyExpression("a · b"), "contingent");
  for (const question of logic.TAUTOLOGY_QUESTIONS) {
    const result = logic.classifyExpression(question.expression);
    assert.equal(result === "tautology", question.isTautology, question.expression);
  }
});

test("school gate names evaluate correctly for all six gates", () => {
  const cases = {
    "1 AND 0": 0,
    "1 AND 1": 1,
    "1 OR 0": 1,
    "NOT 1": 0,
    "1 XOR 1": 0,
    "1 XOR 0": 1,
    "NAND(1, 1)": 0,
    "NAND(0, 1)": 1,
    "NOR(0, 0)": 1,
    "NOR(1, 0)": 0,
    "XNOR(1, 1)": 1,
    "XNOR(1, 0)": 0,
    "NOT (1 AND 0)": 1,
    "1 NAND 0": 1,
  };
  for (const [expression, expected] of Object.entries(cases)) {
    assert.equal(logic.evaluateSchool(expression), expected, expression);
  }
  assert.throws(() => logic.evaluateSchool("A AND B"), /tylko 0, 1/);
});

test("logic and number lessons are numbered in display order", () => {
  logicCourse.LOGIC_LESSONS.forEach((lesson, index) => assert.equal(lesson.num, index + 1, lesson.id));
  course.NUMBER_LESSONS.forEach((lesson, index) => assert.equal(lesson.num, index + 1, lesson.id));
});

test("every logic lesson passes its own exercise and quiz", () => {
  assert.equal(logicCourse.LOGIC_LESSONS.length, 8);
  assert.equal(new Set(logicCourse.LOGIC_LESSONS.map((lesson) => lesson.id)).size, 8);
  for (const lesson of logicCourse.LOGIC_LESSONS) {
    assert.ok(lesson.goals.length >= 3 && lesson.sections.length >= 3);
    assert.ok(lesson.examples.length >= 2);
    assert.equal(logic.isLogicAnswerCorrect(lesson.exercise.answer, lesson.exercise.answer), true);
    assert.ok(lesson.quiz.length >= 4);
    for (const question of lesson.quiz) {
      assert.ok(question.answer >= 0 && question.answer < question.options.length);
      assert.equal(new Set(question.options).size, question.options.length);
      assert.ok(question.explanation);
    }
    if (lesson.gates) {
      for (const gate of lesson.gates) assert.ok(logic.GATE_MAP[gate]);
    }
    if (lesson.circuit) assert.ok(logic.CIRCUITS.some((circuit) => circuit.id === lesson.circuit));
  }
  assert.ok(logicCourse.LOGIC_PROGRESS_KEY.includes("logic"));
});

const digital = loadTs("src/lib/digital.ts");
const digitalCourse = loadTs("src/lib/digital-course.ts");

test("digital routing covers every input and exactly one decoder output", () => {
  for (const a of [0, 1]) for (const b of [0, 1]) {
    for (const select of [0, 1]) {
      assert.equal(digital.mux(a, b, select), select ? b : a);
    }
    const outputs = digital.decode(a, b);
    assert.equal(outputs.length, 4);
    assert.equal(outputs.reduce((sum, bit) => sum + bit, 0), 1);
    assert.equal(outputs[2 * a + b], 1);
  }
});

test("D memory samples only when enabled, across every state and input", () => {
  for (const q of [0, 1]) for (const d of [0, 1]) {
    assert.equal(digital.clockD(q, d, 0), q);
    assert.equal(digital.clockD(q, d, 1), d);
  }
});

test("counter visits all 16 states then wraps without losing a bit", () => {
  let count = 0;
  const seen = new Set();
  for (let i = 0; i < 16; i++) {
    assert.equal(count, i);
    seen.add(count);
    count = digital.nextCounter(count);
  }
  assert.equal(seen.size, 16);
  assert.equal(count, 0);
});

test("digital chapter has unique lessons, complete content and checked answers", () => {
  const lessons = digitalCourse.DIGITAL_LESSONS;
  assert.equal(lessons.length, 5);
  assert.equal(new Set(lessons.map(item => item.id)).size, 5);
  assert.equal(course.NUMBER_CHAPTERS.length, 3);
  assert.equal(digitalCourse.DIGITAL_QUESTION_COUNT, 15);
  assert.notEqual(digitalCourse.DIGITAL_PROGRESS_KEY, logicCourse.LOGIC_PROGRESS_KEY);
  lessons.forEach((lesson, i) => {
    assert.equal(lesson.num, i + 1);
    assert.ok(lesson.sections.length >= 3 && lesson.examples.length >= 2);
    assert.equal(logic.isLogicAnswerCorrect(lesson.exercise.answer, lesson.exercise.answer), true);
    assert.equal(logic.evaluateExpression(lesson.exercise.input), Number(lesson.exercise.answer));
    for (const q of lesson.quiz) {
      assert.ok(q.answer >= 0 && q.answer < q.options.length && q.explanation);
    }
  });
});

const drawing = loadTs("src/lib/gate-drawing.ts");

test("every drawn circuit matches its expression for every possible input", () => {
  assert.equal(drawing.DRAWING_EXAMPLES.length, 5);
  for (const example of drawing.DRAWING_EXAMPLES) {
    assert.equal(example.steps.at(-1).id, "Y");
    const known = new Set(example.variables);
    for (const step of example.steps) {
      assert.equal(step.inputs.length, step.gate === "NOT" ? 1 : 2);
      assert.ok(step.inputs.every(id => known.has(id)), `${example.id}: unknown input`);
      assert.ok(!known.has(step.id));
      known.add(step.id);
    }
    for (let row = 0; row < 2 ** example.variables.length; row++) {
      const inputs = Object.fromEntries(example.variables.map((id, i) => [id, (row >> (example.variables.length - 1 - i)) & 1]));
      const concrete = example.expression.split("=")[1].replace(/[A-D]/g, id => inputs[id]);
      assert.equal(drawing.drawingValues(example, inputs).Y, logic.evaluateExpression(concrete), `${example.id}, row ${row}`);
    }
    const layout = drawing.layoutDrawing(example);
    assert.equal(layout.nodes.filter(node => node.step !== undefined).length, example.steps.length);
    assert.equal(new Set(layout.nodes.map(node => node.key)).size, layout.nodes.length);
    layout.nodes.forEach(node => {
      assert.ok(node.x >= 0 && node.x < layout.width && node.y >= 0 && node.y < layout.height);
      node.children.forEach(child => assert.ok(child.x < node.x, "wires flow left to right"));
    });
  }
});

test("drawing examples distinguish negating an input from negating an entire gate", () => {
  const inputNot = drawing.DRAWING_EXAMPLES.find(item => item.id === "not-and");
  const groupNot = drawing.DRAWING_EXAMPLES.find(item => item.id === "not-group");
  assert.equal(drawing.drawingValues(inputNot, { A: 0, B: 0 }).Y, 0);
  assert.equal(drawing.drawingValues(groupNot, { A: 0, B: 0 }).Y, 1);
});
