const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

function loadTs(path) {
  const js = ts.transpileModule(fs.readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const loadedModule = { exports: {} };
  new Function("exports", "module", js)(loadedModule.exports, loadedModule);
  return loadedModule.exports;
}
const { PHP_LESSONS, PHP_MINUTES } = loadTs("src/lib/php-course.ts");
const { buildTrace } = loadTs("src/lib/php-trace.ts");

test("the full course has ten unique lessons, practical tasks and thirty valid questions", () => {
  assert.equal(PHP_LESSONS.length, 10);
  assert.equal(new Set(PHP_LESSONS.map((l) => l.id)).size, 10);
  assert.equal(
    PHP_MINUTES,
    PHP_LESSONS.reduce((sum, l) => sum + l.minutes, 0),
  );
  assert.equal(
    PHP_LESSONS.reduce((sum, l) => sum + l.questions.length, 0),
    30,
  );
  for (const lesson of PHP_LESSONS) {
    assert.match(lesson.id, /^[a-z-]+$/);
    assert.ok(lesson.goals.length >= 3);
    assert.ok(lesson.sections.length >= 3);
    assert.ok(lesson.mistake && lesson.task.hint && lesson.task.output);
    assert.ok(lesson.task.solution.startsWith("<?php"));
    for (const question of lesson.questions) {
      assert.ok(question.explanation);
      assert.ok(
        question.answer >= 0 && question.answer < question.options.length,
      );
      assert.equal(new Set(question.options).size, question.options.length);
    }
  }
});
for (const kind of ["for", "while"]) {
  test(`${kind}: includes all iterations and the final false condition`, () => {
    const rows = buildTrace(kind, 1, 3);
    assert.deepEqual(
      rows.map((r) => r.value),
      [1, 2, 3, 4],
    );
    assert.deepEqual(
      rows.map((r) => r.condition),
      [true, true, true, false],
    );
    assert.equal(rows.at(-1).output, "1 2 3 ");
  });
  test(`${kind}: initially false condition produces no output`, () => {
    assert.deepEqual(
      buildTrace(kind, 5, 3).map((r) => [r.condition, r.output]),
      [[false, ""]],
    );
  });
}
test("do...while tests after incrementing and executes at least once", () => {
  assert.deepEqual(
    buildTrace("do", 5, 3).map((r) => [r.value, r.condition, r.output]),
    [[5, false, "5 "]],
  );
  assert.deepEqual(
    buildTrace("do", 1, 3).map((r) => r.condition),
    [true, true, false],
  );
  assert.equal(buildTrace("do", 1, 3).at(-1).output, "1 2 3 ");
});
test("every combination offered by the tracer terminates and has the expected output", () => {
  for (const kind of ["for", "while", "do"]) {
    for (const start of [1, 3, 5]) {
      for (const end of [3, 5]) {
        const trace = buildTrace(kind, start, end);
        assert.ok(trace.length <= 6);
        assert.equal(trace.at(-1).condition, false);
        const values = [];
        for (let i = start; i <= end; i++) values.push(i);
        if (kind === "do" && !values.length) values.push(start);
        assert.equal(trace.at(-1).output, values.map((n) => `${n} `).join(""));
      }
    }
  }
});
