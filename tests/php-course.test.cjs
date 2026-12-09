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

test("every material maps to a lesson and original workshops describe their focus", () => {
  const {
    PHP_MATERIALS,
    PHP_TASK_COUNT,
    PHP_QUESTION_COUNT,
    PHP_PROGRESS_KEY,
  } = loadTs("src/lib/php-course.ts");
  assert.equal(PHP_MATERIALS.length, 9);
  assert.equal(PHP_TASK_COUNT, 24);
  assert.equal(PHP_QUESTION_COUNT, 30);
  assert.equal(PHP_PROGRESS_KEY, "classhub-php-completed-materials-v2");
  const filenames = new Set(PHP_MATERIALS.map((m) => m.file));
  assert.equal(filenames.size, 9);
  for (const material of PHP_MATERIALS) {
    assert.ok(
      fs.existsSync(material.file),
      `Missing original: ${material.file}`,
    );
    assert.ok(PHP_LESSONS.some((l) => l.sources.includes(material.file)));
  }
  for (const lesson of PHP_LESSONS) {
    assert.ok(lesson.sources.length > 0);
    lesson.sources.forEach((source) => assert.ok(filenames.has(source)));
    lesson.sections
      .filter((s) => s.code)
      .forEach((s) => assert.ok(s.code.startsWith("<?php")));
    for (const workshop of lesson.workshops ?? []) {
      assert.ok(workshop.focus);
      assert.ok(!("source" in workshop));
      assert.ok(workshop.solution.startsWith("<?php"));
      assert.ok(workshop.title && workshop.hint && workshop.output);
    }
  }
});

test("loop sequence follows the classroom handout without breaking old URLs", () => {
  assert.deepEqual(
    PHP_LESSONS.slice(5).map((l) => l.id),
    ["petla-while", "do-while", "petla-for", "foreach", "podsumowanie"],
  );
});

test("the rewritten curriculum covers the previously missing classroom topics", () => {
  const data = JSON.stringify(PHP_LESSONS);
  for (const topic of [
    "print",
    "var_dump",
    "NULL",
    "array",
    "strlen",
    "strtoupper",
    "round",
    "number_format",
    "min(",
    "max(",
    "abs(",
    "sqrt(",
    "continue",
    "break",
    "$nazwa => $cena",
    "RABAT10",
    "TECH10",
  ]) {
    assert.ok(data.includes(topic), `Missing topic: ${topic}`);
  }
  assert.ok(
    PHP_LESSONS.find((l) => l.id === "warunki").task.solution.includes(
      "elseif ($ilosc > $stanMagazynowy)",
    ),
  );
});

test("all 24 exercises are self-contained, titled and have ordered requirements", () => {
  const titles = new Set();
  for (const lesson of PHP_LESSONS) {
    for (const exercise of [lesson.task, ...(lesson.workshops ?? [])]) {
      assert.ok(exercise.title && exercise.prompt && exercise.hint);
      assert.ok(exercise.steps.length >= 3, exercise.title);
      assert.equal(new Set(exercise.steps).size, exercise.steps.length);
      assert.ok(exercise.steps.every((step) => step.trim().length > 20));
      const instructions = [
        exercise.title,
        exercise.prompt,
        ...exercise.steps,
        exercise.hint,
      ].join(" ");
      assert.doesNotMatch(
        instructions,
        /\.(?:docx|pdf|txt)\b|wersj[ai] [BC]\b|wykonaj zadani[ae] \d|z zad(?:ania)?\.? \d|z poprzedniej lekcji|patrz (?:plik|dokument)/i,
      );
      assert.ok(!titles.has(exercise.title), exercise.title);
      titles.add(exercise.title);
    }
  }
  assert.equal(titles.size, 24);
});
