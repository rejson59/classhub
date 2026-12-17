import { expect, test, type BrowserContext } from "@playwright/test";

const COURSE = "classhub-pi-digital-v1";
const SESSION = "rejson_community_session_v1";
type Completion = { course: string; lesson: string };

test("two devices share completions, isolate accounts, and retry offline work", async ({ browser }) => {
  const accounts = new Map<string, Completion[]>();
  let offline = false;
  async function setup(context: BrowserContext, token: string) {
    await context.addInitScript(({ key, token }) => {
      localStorage.setItem(key, JSON.stringify({ username: token, token }));
    }, { key: SESSION, token });
    await context.route("**/rest/v1/rpc/**", async route => {
      if (route.request().url().endsWith("/classhub_lessons_sync")) {
        if (offline) return route.abort();
        const { p_token, p_items } = route.request().postDataJSON();
        const merged = [...new Map([...(accounts.get(p_token) ?? []), ...p_items].map((item: Completion) => [item.course + item.lesson, item])).values()] as Completion[];
        accounts.set(p_token, merged);
        return route.fulfill({ json: merged });
      }
      return route.fulfill({ json: { items: [] } });
    });
  }
  const token = "account-one-test-token";
  const first = await browser.newContext();
  const second = await browser.newContext();
  await setup(first, token); await setup(second, token);
  const a = await first.newPage(), b = await second.newPage();
  await a.goto("/podstawy-informatyki/uklady-cyfrowe/uklady-kombinacyjne/");
  await expect(a.getByText("Zaliczenia lekcji zsynchronizowane z kontem.", { exact: true })).toBeVisible();
  offline = true;
  const quiz = a.locator(".pi-quiz");
  for (const [index, answer] of [0, 2, 1].entries()) await quiz.locator("fieldset").nth(index).getByRole("radio").nth(answer).check();
  await quiz.getByRole("button", { name: "Sprawdź odpowiedzi", exact: true }).click();
  await expect(a.locator(".pi-lesson-label")).toContainText("zaliczona");
  await expect(a.getByRole("complementary", { name: "Synchronizacja lekcji" })).toContainText("czekają na synchronizację");
  offline = false;
  await a.getByRole("button", { name: "Synchronizuj lekcje", exact: true }).click();
  await expect.poll(() => accounts.get(token)?.length).toBe(1);
  await b.goto("/podstawy-informatyki/uklady-cyfrowe/");
  await expect(b.locator(".pi-outline-item.is-done")).toHaveCount(1);
  await b.evaluate(key => {
    localStorage.setItem(key, JSON.stringify({ username: "second-account", token: "another-test-token" }));
    window.dispatchEvent(new Event("rj:session-change"));
  }, SESSION);
  await expect(b.locator(".pi-outline-item.is-done")).toHaveCount(0);
  expect(accounts.get("another-test-token")).toEqual([]);
  expect(accounts.get(token)).toEqual([{ course: COURSE, lesson: "uklady-kombinacyjne" }]);
  await first.close(); await second.close();
});

test("legacy local lessons are imported only after confirmation and appear on the account", async ({ page }) => {
  const items: Completion[] = [];
  await page.addInitScript(({ course, key }) => {
    localStorage.setItem(key, JSON.stringify({ username: "legacy-test", token: "legacy-account-token" }));
    localStorage.setItem(course, JSON.stringify(["uklady-kombinacyjne"]));
  }, { course: COURSE, key: SESSION });
  await page.route("**/rest/v1/rpc/**", async route => {
    if (route.request().url().endsWith("/classhub_lessons_sync")) {
      const { p_items } = route.request().postDataJSON();
      for (const item of p_items) if (!items.some(other => other.course === item.course && other.lesson === item.lesson)) items.push(item);
      return route.fulfill({ json: items });
    }
    return route.fulfill({ json: { items: [] } });
  });
  await page.goto("/podstawy-informatyki/uklady-cyfrowe/");
  await expect(page.getByText("Zaliczenia lekcji zsynchronizowane z kontem.", { exact: true })).toBeVisible();
  await expect(page.locator(".pi-outline-item.is-done")).toHaveCount(0);
  await page.getByText("Brakuje dawnych zaliczeń z tego urządzenia?", { exact: true }).click();
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Dodaj lokalne zaliczenia do mojego konta", exact: true }).click();
  await expect(page.locator(".pi-outline-item.is-done")).toHaveCount(1);
  await expect.poll(() => items.length).toBe(1);
});
