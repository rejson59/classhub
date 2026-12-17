import { readCommunitySession, rpc } from "./supabase";

export const LESSON_COURSES = ["classhub-php-completed-materials-v2", "classhub-pi-number-systems-v1", "classhub-pi-logic-gates-v1", "classhub-pi-digital-v1"];
export type Completion = { course: string; lesson: string };
export const LESSON_EVENT = "classhub-lessons-change";
const PREFIX = "classhub-account-lessons-v1:";
const tasks = new Map<string, Promise<void>>();
const statuses = new Map<string, "syncing" | "saved" | "error">();
const account = () => readCommunitySession()?.username.toLowerCase() ?? null;
function key(user: string) { return PREFIX + user; }
function clean(data: unknown): Completion[] {
  if (!Array.isArray(data)) throw new Error("Nieprawidłowy zapis lekcji");
  const unique = new Map<string, Completion>();
  for (const item of data) if (item && LESSON_COURSES.includes(item.course) && typeof item.lesson === "string" && /^[a-z0-9][a-z0-9-]{0,95}$/.test(item.lesson)) unique.set(item.course + ":" + item.lesson, { course: item.course, lesson: item.lesson });
  return [...unique.values()];
}
function read(user: string) { return clean(JSON.parse(localStorage.getItem(key(user)) || "[]")); }
function notify() { window.dispatchEvent(new Event(LESSON_EVENT)); }
export function lessonSyncStatus() {
  const user = account();
  return user ? statuses.get(user) ?? "syncing" : "guest";
}
export function readLessonCompletions(course: string): string[] {
  const user = account();
  if (user) return read(user).filter(item => item.course === course).map(item => item.lesson);
  const data: unknown = JSON.parse(localStorage.getItem(course) || "[]");
  return Array.isArray(data) ? data.filter((id): id is string => typeof id === "string") : [];
}
export function completeLesson(course: string, lesson: string) {
  const user = account();
  if (user) {
    localStorage.setItem(key(user), JSON.stringify(clean([...read(user), { course, lesson }])));
    statuses.set(user, "syncing");
  } else {
    localStorage.setItem(course, JSON.stringify([...new Set([...readLessonCompletions(course), lesson])]));
  }
  notify();
  if (user) void syncLessons();
}

/** Union-only RPC: retries cannot duplicate or erase another device's completions. */
export function syncLessons(): Promise<void> {
  const session = readCommunitySession();
  if (!session) return Promise.resolve();
  const user = session.username.toLowerCase();
  const existing = tasks.get(user);
  if (existing) return existing;
  const task = (async () => {
    statuses.set(user, "syncing");
    notify();
    try {
      while (account() === user) {
        const batch = read(user);
        const remote = clean(await rpc<Completion[]>("classhub_lessons_sync", { p_token: session.token, p_items: batch }));
        // Do not render or write a response belonging to a session that has changed.
        if (account() !== user || readCommunitySession()?.token !== session.token) return;
        const latest = read(user);
        const merged = clean([...remote, ...latest]);
        localStorage.setItem(key(user), JSON.stringify(merged));
        const uploaded = new Set(batch.map(item => item.course + ":" + item.lesson));
        if (latest.some(item => !uploaded.has(item.course + ":" + item.lesson))) continue;
        statuses.set(user, "saved");
        break;
      }
    } catch {
      statuses.set(user, "error");
    }
  })().finally(() => { tasks.delete(user); notify(); });
  tasks.set(user, task);
  return task;
}

/** Legacy completions have no known owner: import requires an explicit confirmation. */
export function hasLocalLessons() {
  return LESSON_COURSES.some(course => {
    const value: unknown = JSON.parse(localStorage.getItem(course) || "[]");
    return Array.isArray(value) && value.length > 0;
  });
}
export function importLocalLessons() {
  const user = account();
  if (!user) return;
  const imported: Completion[] = [];
  for (const course of LESSON_COURSES) {
    const data: unknown = JSON.parse(localStorage.getItem(course) || "[]");
    if (Array.isArray(data)) data.forEach(lesson => imported.push({ course, lesson }));
  }
  localStorage.setItem(key(user), JSON.stringify(clean([...read(user), ...imported])));
  notify();
  return syncLessons();
}
