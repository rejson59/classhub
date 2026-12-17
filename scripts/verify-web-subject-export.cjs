// Static host regression: both new pages and all legacy redirects must exist.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const mod = { exports: {} };
const js = ts.transpileModule(fs.readFileSync("src/lib/php-course.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText;
new Function("exports", "module", js)(mod.exports, mod);
const { PHP_LESSONS, WEB_SUBJECT_HREF } = mod.exports;
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
for (const suffix of ["", ...PHP_LESSONS.map(lesson => `/${lesson.id}`)]) {
  const current = fs.readFileSync(`out${WEB_SUBJECT_HREF}${suffix}/index.html`, "utf8");
  assert.ok(current.includes('class="php-'), `Missing course content for ${suffix}`);
  assert.ok(!current.includes(`href="${base}/php`), `Old navigation for ${suffix}`);
  const legacy = fs.readFileSync(`out/php${suffix}/index.html`, "utf8");
  assert.ok(legacy.includes(`<noscript><meta http-equiv="refresh" content="0;url=${base}${WEB_SUBJECT_HREF}${suffix}/"`), `Missing static redirect for ${suffix}`);
  assert.ok(legacy.includes('content="noindex, follow"'), `Legacy page should not be indexed: ${suffix}`);
  assert.ok(legacy.includes(`href="${base}${WEB_SUBJECT_HREF}${suffix}/"`), `Missing fallback for ${suffix}`);
}
console.log(`Verified ${PHP_LESSONS.length + 1} new pages and legacy redirects with basePath ${base || "/"}.`);
