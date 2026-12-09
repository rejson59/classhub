const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

const compiled = ts.transpileModule(
  fs.readFileSync("src/components/PhpOnlineEditor.tsx", "utf8"),
  {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
    },
  },
).outputText;
const loaded = { exports: {} };
new Function("require", "exports", "module", compiled)(
  require,
  loaded.exports,
  loaded,
);
const { PhpCodeExample, PhpOnlineGuide, PHP_ONLINE_EDITOR_URL, copyExactCode } =
  loaded.exports;

test("examples offer copying and an explicit external W3Schools link", () => {
  const code = '<?php\necho "<script>alert(1)</script>";';
  const html = renderToStaticMarkup(
    React.createElement(PhpCodeExample, { code }),
  );
  assert.ok(html.includes("Kopiuj kod"));
  assert.ok(html.includes('target="_blank"'));
  assert.ok(html.includes('rel="noopener noreferrer"'));
  assert.ok(html.includes(PHP_ONLINE_EDITOR_URL.replaceAll("&", "&amp;")));
  assert.ok(!html.includes("<script>alert(1)</script>"));
  assert.ok(html.includes("Kod nie wkleja się automatycznie"));
  const url = new URL(PHP_ONLINE_EDITOR_URL);
  assert.equal(url.protocol, "https:");
  assert.equal(url.hostname, "www.w3schools.com");
  assert.equal(url.searchParams.get("filename"), "tryphp_intro");
});

test("quiz and simulated fragments can hide run/copy actions", () => {
  const html = renderToStaticMarkup(
    React.createElement(PhpCodeExample, { code: 'echo "A";', runnable: false }),
  );
  assert.ok(!html.includes("Kopiuj kod"));
  assert.ok(!html.includes("w3schools.com"));
  assert.ok(html.includes("echo"));
});

test("online guide explains replacing the whole editor and pressing Run", () => {
  const html = renderToStaticMarkup(React.createElement(PhpOnlineGuide));
  assert.ok(html.includes("Zastąp całą zawartość"));
  assert.ok(html.includes("Run"));
  assert.ok(html.includes("nie musisz instalować XAMPP"));
});


test("clipboard receives the exact multiline source, including indentation and special characters", async () => {
  const code = '<?php\n// Zażółć\nif (true) {\n    echo "A<br>B";\n}\n';
  let copied = null;
  await copyExactCode(code, { writeText: async (text) => { copied = text; } });
  assert.equal(copied, code);
  assert.equal(copied.split("\n").length, 6);
  await assert.rejects(copyExactCode(code, { writeText: async () => { throw new Error("denied"); } }));
});
