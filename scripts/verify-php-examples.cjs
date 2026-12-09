// Optional execution check; no PHP runtime is shipped to the browser.
// Usage: PHP_BIN=/path/to/php npm run test:php
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const ts = require("typescript");
const compiled = ts.transpileModule(
  fs.readFileSync("src/lib/php-course.ts", "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS } },
).outputText;
const loaded = { exports: {} };
new Function("exports", "module", compiled)(loaded.exports, loaded);
const samples = loaded.exports.PHP_LESSONS.flatMap((lesson) => [
  ...lesson.sections
    .filter((s) => s.code && s.output !== undefined)
    .map((s) => ({
      id: `${lesson.id}: ${s.title}`,
      code: s.code,
      expected: s.output,
    })),
  {
    id: `${lesson.id}: main task`,
    code: lesson.task.solution,
    expected: lesson.task.output,
  },
  ...(lesson.workshops ?? []).map((w) => ({
    id: `${lesson.id}: ${w.title}`,
    code: w.solution,
    expected: w.output,
  })),
]);
// Regression cases from the material's testing checklist.
const calculator = loaded.exports.PHP_LESSONS.find(
  (l) => l.id === "warunki",
).task;
for (const [name, from, to, expected] of [
  [
    "zero price",
    "$cenaJednostkowa = 189.90;",
    "$cenaJednostkowa = 0;",
    "Błąd: podano nieprawidłowe dane zamówienia.",
  ],
  [
    "zero quantity",
    "$ilosc = 3;",
    "$ilosc = 0;",
    "Błąd: podano nieprawidłowe dane zamówienia.",
  ],
  [
    "too short name",
    '$imieNazwisko = "Anna Kowalska";',
    '$imieNazwisko = "A";',
    "Błąd: podano nieprawidłowe dane zamówienia.",
  ],
  [
    "out of stock",
    "$ilosc = 3;",
    "$ilosc = 10;",
    "Nie można zrealizować zamówienia. Brak wymaganej liczby produktów.",
  ],
]) {
  samples.push({
    id: `calculator variant: ${name}`,
    code: calculator.solution.replace(from, to),
    expected,
  });
}
samples.push({
  id: "calculator variant: loyal customer gets only 5% for an invalid code",
  code: calculator.solution.replace(
    '$kodRabatowy = "tech10";',
    '$kodRabatowy = "BRAK";',
  ),
  expected: calculator.output
    .replace("Rabat: 10%", "Rabat: 5%")
    .replace("56,97", "28,49")
    .replace("512,73", "541,21"),
});
samples.push({
  id: "calculator variant: no discount for an invalid code and a new customer",
  code: calculator.solution
    .replace('$kodRabatowy = "tech10";', '$kodRabatowy = "BRAK";')
    .replace("$stalyKlient = true;", "$stalyKlient = false;"),
  expected: calculator.output
    .replace("Rabat: 10%", "Rabat: 0%")
    .replace("56,97", "0,00")
    .replace("512,73", "569,70"),
});
const project = loaded.exports.PHP_LESSONS.find((l) => l.id === "podsumowanie");
samples.push({
  id: "project A variant: empty order",
  code: project.task.solution.replace("$liczbaSztuk = 5;", "$liczbaSztuk = 0;"),
  expected:
    "Liczba sztuk do wysyłki: 0\nWartość zamówienia: 0 zł\nZamówienie gotowe do wysyłki.",
});
samples.push({
  id: "project A variant: do not accept a payment for an empty order",
  code: project.workshops[0].solution.replace(
    "$wartoscZamowienia = 160;",
    "$wartoscZamowienia = 0;",
  ),
  expected: "Reszta: 0 zł",
});
const workdir = fs.mkdtempSync(path.join(os.tmpdir(), "classhub-php-"));
try {
  // Each example has its own variable scope, like a separate file in Tryit.
  // Use base64 to avoid PHP interpolation and escape-sequence differences.
  const safeScript =
    "<?php\n" +
    samples
      .map(
        (sample, i) =>
          `echo "\\nCLASSHUB_START_${i}\\n";\n(function () { eval(base64_decode('${Buffer.from("?>" + sample.code).toString("base64")}')); })();\necho "\\nCLASSHUB_END_${i}\\n";`,
      )
      .join("\n");
  const filename = path.join(workdir, "examples.php");
  fs.writeFileSync(filename, safeScript);
  const result = spawnSync(
    process.env.PHP_BIN || "php",
    ["-d", "display_errors=1", filename],
    { encoding: "utf8", timeout: 90000, maxBuffer: 4 * 1024 * 1024 },
  );
  if (result.error) throw result.error;
  if (result.status !== 0 || result.stderr.trim())
    throw new Error(result.stderr || result.stdout);
  const normalize = (text) =>
    text
      .replace(/\r?\n(?=<br\s*\/?\s*>)/gi, "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(?:h[1-6]|p)>/gi, "\n")
      .replace(/<[^>]+>/g, "")
      .replaceAll("\r", "")
      .trim();
  let failed = 0;
  for (const [i, sample] of samples.entries()) {
    const start = `CLASSHUB_START_${i}\n`;
    const end = `\nCLASSHUB_END_${i}`;
    const actual = result.stdout.split(start)[1]?.split(end)[0];
    if (
      actual === undefined ||
      normalize(actual) !== normalize(sample.expected)
    ) {
      console.error(
        `FAIL ${sample.id}\nExpected:\n${sample.expected}\nActual:\n${actual}`,
      );
      failed++;
    }
  }
  if (failed)
    throw new Error(`${failed} of ${samples.length} PHP outputs differ`);
  console.log(
    `All ${samples.length} PHP examples and solutions match their expected output.`,
  );
} finally {
  fs.rmSync(workdir, { recursive: true, force: true });
}
