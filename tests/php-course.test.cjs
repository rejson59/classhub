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

test("the full course has fifteen unique lessons, practical tasks and forty-seven valid questions", () => {
  assert.equal(PHP_LESSONS.length, 15);
  assert.equal(new Set(PHP_LESSONS.map((l) => l.id)).size, 15);
  assert.equal(
    PHP_MINUTES,
    PHP_LESSONS.reduce((sum, l) => sum + l.minutes, 0),
  );
  assert.equal(
    PHP_LESSONS.reduce((sum, l) => sum + l.questions.length, 0),
    47,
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
  assert.equal(PHP_MATERIALS.length, 10);
  assert.equal(PHP_TASK_COUNT, 29);
  assert.equal(PHP_QUESTION_COUNT, 47);
  assert.equal(PHP_PROGRESS_KEY, "classhub-php-completed-materials-v2");
  const filenames = new Set(PHP_MATERIALS.map((m) => m.file));
  assert.equal(filenames.size, 10);
  for (const material of PHP_MATERIALS) {
    if (!material.providedAsText) assert.ok(fs.existsSync(material.file), `Missing original: ${material.file}`);
    else assert.equal(material.file, "Funkcje w PHP — materiał z lekcji");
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
    PHP_LESSONS.slice(5, 10).map((l) => l.id),
    ["petla-while", "do-while", "petla-for", "tablice", "foreach"],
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

test("all 29 exercises are self-contained, titled and have ordered requirements", () => {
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
  assert.equal(titles.size, 29);
});

test("subject modules cover all lessons once, preserve old IDs and end in the existing project", () => {
  const { PHP_MODULES, WEB_SUBJECT_TITLE } = loadTs("src/lib/php-course.ts");
  assert.equal(WEB_SUBJECT_TITLE, "Programowanie aplikacji internetowych");
  assert.equal(PHP_MODULES.length, 4);
  const ids = PHP_MODULES.flatMap(module => module.lessons);
  assert.deepEqual(ids, PHP_LESSONS.map(lesson => lesson.id));
  assert.equal(new Set(ids).size, 15);
  for (const old of ["pierwszy-program", "zmienne", "tekst", "operatory", "warunki", "petla-while", "do-while", "petla-for", "foreach", "podsumowanie"]) assert.ok(ids.includes(old));
  assert.equal(ids.at(-1), "podsumowanie");
});

test("function lessons cover the full supplied handout and its cinema test", () => {
  const functions = PHP_LESSONS.filter(lesson => lesson.id.startsWith("funkcje-"));
  assert.equal(functions.length, 4);
  const data = JSON.stringify(functions);
  for (const term of ["count(", "function ", "Parametr", "argument", "$koszt = 15", "return", "&$kwota", "...$ceny", "foreach", "strict_types=1", "TypeError", ": int", ": void", "htmlspecialchars", "<!DOCTYPE html>"]) assert.ok(data.includes(term), term);
  const tickets = functions.find(lesson => lesson.id === "funkcje-parametry-return").task;
  assert.ok(tickets.solution.includes("function obliczKosztBiletow($cenaBiletu, $liczbaOsob)"));
  assert.ok(tickets.solution.includes("$cena = 25;") && tickets.solution.includes("$osoby = 4;"));
  assert.match(tickets.output, /100 zł/);
  const typed = functions.find(lesson => lesson.id === "funkcje-typy-projekt");
  assert.match(typed.task.solution, /^<\?php\ndeclare\(strict_types=1\);/);
});

test("subject URL changes without replacing lesson IDs or cloud progress key", () => {
  const { WEB_SUBJECT_HREF, PHP_PROGRESS_KEY } = loadTs("src/lib/php-course.ts");
  assert.equal(WEB_SUBJECT_HREF, "/programowanie-aplikacji-internetowych");
  assert.equal(PHP_PROGRESS_KEY, "classhub-php-completed-materials-v2");
  assert.ok(fs.existsSync(`src/app${WEB_SUBJECT_HREF}/page.tsx`));
  assert.ok(fs.existsSync(`src/app${WEB_SUBJECT_HREF}/[lesson]/page.tsx`));
  assert.ok(fs.existsSync("src/app/php/[lesson]/page.tsx"));
  const view = fs.readFileSync("src/components/PhpCourse.tsx", "utf8");
  assert.ok(!view.includes('href="/php"') && !view.includes('href={`/php/'));
});

test("arrays lesson precedes foreach and covers list mutation, keys and nesting", () => {
  const index = PHP_LESSONS.findIndex(lesson => lesson.id === "tablice");
  assert.equal(PHP_LESSONS[index + 1].id, "foreach");
  const lesson = PHP_LESSONS[index];
  assert.equal(lesson.title, "Tablice (arrays) w PHP");
  assert.equal(lesson.questions.length, 5);
  const content = JSON.stringify(lesson);
  for (const topic of ["array(", "count(", "unset(", "array_values(", "array_key_exists(", "isset(", "??", "print_r(", "var_dump(", "$koszyk[1]", "=>"]) assert.ok(content.includes(topic), topic);
  assert.match(lesson.task.output, /Notes: 36 zł/);
});
