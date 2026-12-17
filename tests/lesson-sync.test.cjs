const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const COURSE = 'classhub-pi-logic-gates-v1';
function device(server) {
  const storage = new Map();
  let session = null, offline = false, block = false, pause = null;
  const local = {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => { if (block) throw Error('storage'); storage.set(key, value); },
  };
  const js = ts.transpileModule(fs.readFileSync('src/lib/lesson-sync.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const mod = { exports: {} };
  const supabase = {
    readCommunitySession: () => session,
    rpc: async (_, { p_token, p_items }) => {
      if (offline) throw Error('offline');
      if (pause) { const fn = pause; pause = null; await fn(); }
      const known = server.get(p_token) ?? [];
      const merged = [...new Map([...known, ...p_items].map(item => [item.course + item.lesson, item])).values()];
      server.set(p_token, merged);
      return structuredClone(merged);
    },
  };
  new Function('require', 'module', 'exports', 'localStorage', 'window', js)(() => supabase, mod, mod.exports, local, new EventTarget());
  return { api: mod.exports, storage, login(name) { session = name ? { username: name, token: name } : null; }, offline(value) { offline = value; }, block(value) { block = value; }, pause(fn) { pause = fn; } };
}

test('two isolated devices sync union of lessons without deleting either completion', async () => {
  const server = new Map();
  const a = device(server), b = device(server);
  a.login('alice'); b.login('alice');
  a.api.completeLesson(COURSE, 'bity-i-zdania');
  await a.api.syncLessons();
  await b.api.syncLessons();
  assert.deepEqual(b.api.readLessonCompletions(COURSE), ['bity-i-zdania']);
  b.api.completeLesson(COURSE, 'bramki-podstawowe');
  await b.api.syncLessons();
  await a.api.syncLessons();
  assert.equal(a.api.readLessonCompletions(COURSE).length, 2);
  await a.api.syncLessons();
  assert.equal(server.get('alice').length, 2);
});

test('offline account cache retries only for its owner, guest and other users stay isolated', async () => {
  const server = new Map(), d = device(server);
  d.api.completeLesson(COURSE, 'guest-lesson');
  d.login('alice');
  await d.api.syncLessons();
  assert.deepEqual(d.api.readLessonCompletions(COURSE), []);
  d.offline(true);
  d.api.completeLesson(COURSE, 'alice-lesson');
  await d.api.syncLessons();
  assert.equal(d.api.lessonSyncStatus(), 'error');
  d.login('bob'); d.offline(false);
  await d.api.syncLessons();
  assert.deepEqual(d.api.readLessonCompletions(COURSE), []);
  assert.deepEqual(server.get('bob'), []);
  d.login('alice'); await d.api.syncLessons();
  assert.deepEqual(d.api.readLessonCompletions(COURSE), ['alice-lesson']);
  d.login(null);
  assert.deepEqual(d.api.readLessonCompletions(COURSE), ['guest-lesson']);
});

test('explicit legacy import is additive, repeatable, and leaves original local backup intact', async () => {
  const d = device(new Map());
  d.storage.set(COURSE, JSON.stringify(['old-lesson']));
  assert.equal(d.api.hasLocalLessons(), true);
  d.login('alice');
  await d.api.syncLessons();
  assert.deepEqual(d.api.readLessonCompletions(COURSE), []);
  await d.api.importLocalLessons(); await d.api.importLocalLessons();
  assert.deepEqual(d.api.readLessonCompletions(COURSE), ['old-lesson']);
  assert.equal(d.storage.get(COURSE), '["old-lesson"]');
});

test('late responses after account switch cannot leak old account completions', async () => {
  const server = new Map([['alice', [{ course: COURSE, lesson: 'alice-only' }]]]);
  const d = device(server);
  d.login('alice');
  let release;
  d.pause(() => new Promise(resolve => { release = resolve; }));
  const request = d.api.syncLessons();
  d.login('bob'); await d.api.syncLessons();
  release(); await request;
  assert.deepEqual(d.api.readLessonCompletions(COURSE), []);
});

test('completion added while a request is in flight gets uploaded by the same sync task', async () => {
  const server = new Map(), d = device(server);
  d.login('alice');
  let release;
  d.pause(() => new Promise(resolve => { release = resolve; }));
  const request = d.api.syncLessons();
  d.api.completeLesson(COURSE, 'new-lesson');
  release(); await request;
  assert.equal(server.get('alice')[0].lesson, 'new-lesson');
});

test('blocked storage never reports success or silently loses a queued write', async () => {
  const d = device(new Map()); d.login('alice'); d.block(true);
  assert.throws(() => d.api.completeLesson(COURSE, 'new-lesson'), /storage/);
  await d.api.syncLessons();
  assert.equal(d.api.lessonSyncStatus(), 'error');
});
