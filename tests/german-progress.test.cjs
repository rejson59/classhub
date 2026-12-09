const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

function load(path, resolve = require) {
  const js = ts.transpileModule(fs.readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const mod = { exports: {} };
  new Function("require", "exports", "module", js)(resolve, mod.exports, mod);
  return mod.exports;
}
const german = load("src/lib/german.ts");
const exercises = load("src/lib/exercises.ts", (name) => name === "./german" ? german : require(name));

test("German quiz generates the requested number and distinguishes verbs", () => {
  for (let i = 0; i < 40; i++) {
    for (const [skill, count] of Object.entries(exercises.DEFAULT_COUNT)) {
      const questions = exercises.generateFor(skill, count);
      assert.equal(questions.length, count, skill);
    }
    const verbs = exercises.generateFor("czasowniki", 8);
    assert.equal(new Set(verbs.map((q) => q.key)).size, 8);
    assert.equal(exercises.generateFor("polacz", 1).length, 1);
    assert.equal(exercises.generateFor("polacz", 0).length, 0);
  }
});

function makeClient() {
  const map = new Map();
  global.localStorage = {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, val) => map.set(key, String(val)),
    removeItem: (key) => map.delete(key),
  };
  global.window = new EventTarget();
  let session = null;
  let fail = false;
  const sent = [];
  const supabase = {
    readCommunitySession: () => session,
    rpc: async (name, args) => {
      if (fail) throw new Error("offline");
      sent.push({ name, ...args });
      return name === "classhub_attempts_get" ? { items: [] } : args.p_items.length;
    },
  };
  const client = load("src/lib/client.ts", (name) => {
    if (name === "./german") return german;
    if (name === "./supabase") return supabase;
    return require(name);
  });
  return { client, map, sent, setSession: (s) => { session = s; }, setFail: (v) => { fail = v; } };
}

test("guest progress is saved locally and not uploaded after login", async () => {
  const env = makeClient();
  await env.client.saveAttempts([{ skill: "pytania", key: "q:wo", correct: true }]);
  assert.equal((await env.client.fetchProgress()).total, 1);
  env.setSession({ username: "Ala", token: "token" });
  await env.client.retryPendingAttempts();
  assert.equal(env.sent.length, 0);
  assert.equal((await env.client.fetchProgress()).total, 0);
});

test("offline results remain queued for the same account and retry without mixing accounts", async () => {
  const env = makeClient();
  env.setSession({ username: "Ala", token: "token-a" });
  env.setFail(true);
  const oldWarn = console.warn;
  console.warn = () => {};
  try {
    await Promise.all([
      env.client.saveAttempts([{ skill: "pytania", key: "q:wo", correct: true }]),
      env.client.saveAttempts([{ skill: "liczby", key: "n:de:tens", correct: false }]),
    ]);
    assert.equal(env.client.saveStatus().pending, 2);
    env.setSession({ username: "Ola", token: "token-b" });
    env.setFail(false);
    await env.client.retryPendingAttempts();
    assert.equal(env.sent.length, 0);
    env.setSession({ username: "Ala", token: "token-a" });
    await env.client.retryPendingAttempts();
    assert.equal(env.client.saveStatus().pending, 0);
    assert.equal(env.sent.length, 1);
    assert.equal(env.sent[0].p_token, "token-a");
    assert.equal(env.sent[0].p_items.length, 2);
  } finally { console.warn = oldWarn; }
});

test("storage errors are visible instead of silently reporting success", async () => {
  const env = makeClient();
  global.localStorage.setItem = () => { throw new Error("blocked"); };
  const oldWarn = console.warn;
  console.warn = () => {};
  try {
    await env.client.saveAttempts([{ skill: "pytania", key: "q:wo", correct: true }]);
    assert.equal(env.client.saveStatus().storageFailure, true);
  } finally { console.warn = oldWarn; }
});

test("today and streak use local calendar days around midnight", () => {
  const previousTZ = process.env.TZ;
  process.env.TZ = "Europe/Warsaw";
  try {
    const env = makeClient();
    const rows = [
      { skill: "pytania", item_key: "q:wo", correct: true, created_at: "2026-01-02T23:30:00Z" },
      { skill: "pytania", item_key: "q:wo", correct: true, created_at: "2026-01-01T23:30:00Z" },
    ];
    const progress = env.client.summarize(rows, new Date("2026-01-02T23:45:00Z"));
    assert.equal(progress.today, 1);
    assert.equal(progress.streak, 2);
  } finally { process.env.TZ = previousTZ; }
});
