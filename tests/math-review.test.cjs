const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const js = ts.transpileModule(fs.readFileSync("src/lib/math-review.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText;
const mod = { exports: {} };
new Function("exports", "module", js)(mod.exports, mod);
const { MATH_EXAMPLES, MATH_QUESTIONS } = mod.exports;

test("review covers both sheets with complete solutions and valid unique quiz choices", () => {
  assert.equal(MATH_EXAMPLES.length, 10);
  assert.equal(MATH_QUESTIONS.length, 8);
  for (const example of MATH_EXAMPLES) assert.ok(example.expression && example.result && example.steps.length >= 2);
  for (const q of MATH_QUESTIONS) {
    assert.ok(q.answer >= 0 && q.answer < q.options.length && q.explanation);
    assert.equal(new Set(q.options).size, q.options.length);
  }
  assert.deepEqual(MATH_QUESTIONS.map((q) => q.answer), [1, 0, 1, 0, 1, 1, 0, 1]);
});

test("the stated equation solutions and interval boundaries satisfy the source problems", () => {
  assert.ok(Math.abs((3 * (1 / 7) - 1) - 2 * ((1 / 7) - 1) / 3) < 1e-12); // both sides multiplied by 2
  const x = 13 / 17;
  assert.ok(Math.abs((3 * x - 5) ** 2 - (4 * x - 1 + 9 * x ** 2)) < 1e-12);
  const y = 9 / 4;
  assert.equal((2 * y - 3) ** 2, 4 * y * (y - 2));
  assert.ok(Math.abs(7 / 3 - (2 / 3) / 4 - 13 / 6) < 1e-12);
  for (const value of [-5, -2.5, 0, 2, 3.5, 4]) {
    assert.equal(3 * Math.abs(2 * value - 1) > 18, value < -2.5 || value > 3.5);
    const A = value <= 2, B = value > 0 && value < 8;
    assert.equal(A && !B, value <= 0);
    assert.equal(B && !A, value > 2 && value < 8);
  }
});
