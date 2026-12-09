const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

const js = ts.transpileModule(fs.readFileSync("src/lib/subjects.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText;
const mod = { exports: {} };
new Function("require", "exports", "module", js)(require, mod.exports, mod);

test("each listed subject has a unique working page and descriptive metadata", () => {
  const subjects = mod.exports.SUBJECTS;
  assert.ok(subjects.length >= 2);
  assert.equal(new Set(subjects.map((subject) => subject.id)).size, subjects.length);
  assert.equal(new Set(subjects.map((subject) => subject.href)).size, subjects.length);
  for (const subject of subjects) {
    assert.match(subject.href, /^\/[a-z-]+$/);
    assert.ok(fs.existsSync(`src/app${subject.href}/page.tsx`), subject.href);
    assert.ok(subject.title && subject.category && subject.description && subject.detail && subject.icon);
  }
});
