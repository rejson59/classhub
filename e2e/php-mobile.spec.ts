import { expect, test } from "@playwright/test";

for (const width of [320, 375, 768, 1440]) {
  test(`PHP course and lesson fit a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    for (const path of ["/programowanie-aplikacji-internetowych/", "/programowanie-aplikacji-internetowych/tablice/", "/programowanie-aplikacji-internetowych/funkcje-podstawy/", "/programowanie-aplikacji-internetowych/funkcje-parametry-return/", "/programowanie-aplikacji-internetowych/funkcje-referencje/", "/programowanie-aplikacji-internetowych/funkcje-typy-projekt/", "/programowanie-aplikacji-internetowych/pierwszy-program/"]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const sizes = await page.evaluate(() => ({
        width: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(sizes.scrollWidth, `horizontal overflow on ${path}`).toBeLessThanOrEqual(sizes.width);
    }
    await expect(page.getByRole("navigation", { name: "Przejdź do części lekcji" })).toBeVisible();
    await page.getByRole("link", { name: "Zadanie", exact: true }).click();
    await expect(page.locator("#zadanie")).toBeVisible();
    const firstCode = page.locator("figure.php-code").filter({ has: page.getByRole("button", { name: "Kopiuj kod" }) }).first();
    await expect(firstCode.getByRole("link", { name: /Otwórz edytor W3Schools/ })).toHaveAttribute("target", "_blank");
  });
}

test("copy passes exact source with line breaks and indentation to the clipboard", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
      writeText: async (value: string) => { (window as unknown as { copiedCode: string }).copiedCode = value; },
    } });
  });
  await page.goto("/programowanie-aplikacji-internetowych/warunki/");
  const example = page.locator("figure.php-code").first();
  const source = await example.locator("pre code").textContent();
  expect(source).toContain("\n    ");
  await example.getByRole("button", { name: "Kopiuj kod" }).click();
  await expect(example.getByRole("status")).toContainText("nowymi wierszami");
  expect(await page.evaluate(() => (window as unknown as { copiedCode: string }).copiedCode)).toBe(source);
});

test("manual copy fallback exposes and selects the same multiline source", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
      writeText: async () => { throw new Error("clipboard denied"); },
    } });
  });
  await page.goto("/programowanie-aplikacji-internetowych/warunki/");
  const example = page.locator("figure.php-code").first();
  const source = await example.locator("pre code").textContent();
  expect(source).toContain("\n    ");
  await example.getByRole("button", { name: "Kopiuj kod" }).click();
  const field = example.getByRole("textbox", { name: /Kod źródłowy/ });
  await expect(field).toHaveValue(source!);
  await example.getByRole("button", { name: "Zaznacz cały kod" }).click();
  const selection = await field.evaluate((el: HTMLTextAreaElement) => ({ start: el.selectionStart, end: el.selectionEnd, length: el.value.length }));
  expect(selection).toEqual({ start: 0, end: selection.length, length: selection.length });
});

test("renamed subject has four ordered modules and retains legacy completions", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("classhub-php-completed-materials-v2", JSON.stringify(["pierwszy-program"]));
  });
  await page.goto("/");
  await page.getByRole("link", { name: /Programowanie aplikacji internetowych/ }).click();
  await expect(page).toHaveURL(/\/programowanie-aplikacji-internetowych\//);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Programowanie aplikacji internetowych");
  await expect(page.locator(".php-lesson-link")).toHaveCount(15);
  await expect(page.locator("#funkcje .php-lesson-link")).toHaveCount(4);
  await expect(page.getByRole("region", { name: "Postęp kursu" })).toContainText("1 z 15 lekcji zaliczonych");
  await page.locator("#funkcje").getByRole("link", { name: /Parametry, argumenty i return/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Parametry, argumenty i return");
  const task = page.locator("#zadanie");
  await expect(task).toContainText("25 zł i 4 osoby → 100 zł");
});

test("function quiz, practical task and completion retain the same progress key", async ({ page }) => {
  await page.goto("/programowanie-aplikacji-internetowych/funkcje-parametry-return/");
  const completion = page.getByRole("region", { name: "Zaliczenie lekcji", exact: true });
  await expect(completion.getByRole("button", { name: "Zapisz zaliczenie lekcji" })).toBeDisabled();
  const quiz = page.locator("#quiz");
  for (const [i, answer] of [1, 2, 1].entries()) await quiz.locator("fieldset").nth(i).getByRole("radio").nth(answer).check();
  await quiz.getByRole("button", { name: "Sprawdź odpowiedzi", exact: true }).click();
  await expect(quiz).toContainText("Wynik: 3/3");
  await expect(completion.getByRole("button", { name: "Zapisz zaliczenie lekcji" })).toBeDisabled();
  await page.getByRole("checkbox", { name: "Wykonałem/am zadanie i rozumiem rozwiązanie." }).check();
  await completion.getByRole("button", { name: "Zapisz zaliczenie lekcji" }).click();
  await expect(completion).toContainText("Lekcja zaliczona!");
  await page.reload();
  await expect(page.getByRole("region", { name: "Zaliczenie lekcji", exact: true })).toContainText("Lekcja zaliczona!");
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("classhub-php-completed-materials-v2") || "[]"));
  expect(saved).toContain("funkcje-parametry-return");
});

test("function lessons follow loops and precede the existing final project", async ({ page }) => {
  await page.goto("/programowanie-aplikacji-internetowych/foreach/");
  await page.getByRole("navigation", { name: "Nawigacja pomiędzy lekcjami" }).getByRole("link", { name: /Następna/ }).click();
  await expect(page).toHaveURL(/funkcje-podstawy/);
  await page.goto("/programowanie-aplikacji-internetowych/funkcje-typy-projekt/");
  await expect(page.getByRole("heading", { name: /Kompletna strona: logika przed prezentacją/ })).toBeVisible();
  await page.getByRole("navigation", { name: "Nawigacja pomiędzy lekcjami" }).getByRole("link", { name: /Następna/ }).click();
  await expect(page).toHaveURL(/podsumowanie/);
});

test("old PHP URLs redirect to the named subject without losing query or lesson anchor", async ({ page }) => {
  await page.goto("/php/?from=bookmark#funkcje");
  await expect(page).toHaveURL(/\/programowanie-aplikacji-internetowych\/\?from=bookmark#funkcje$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Programowanie aplikacji internetowych");
  await page.goto("/php/funkcje-parametry-return/?from=bookmark#zadanie");
  await expect(page).toHaveURL(/\/programowanie-aplikacji-internetowych\/funkcje-parametry-return\/\?from=bookmark#zadanie$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Parametry, argumenty i return");
  await expect(page.locator("#zadanie")).toBeVisible();
});

test("old lesson bookmark retains completion and all visible lesson links use the new path", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("classhub-php-completed-materials-v2", JSON.stringify(["pierwszy-program"]));
  });
  await page.goto("/php/pierwszy-program/");
  await expect(page).toHaveURL(/\/programowanie-aplikacji-internetowych\/pierwszy-program\/$/);
  await expect(page.getByRole("region", { name: "Zaliczenie lekcji", exact: true })).toContainText("Lekcja zaliczona!");
  await expect(page.locator('a[href^="/php"]')).toHaveCount(0);
  await page.getByRole("link", { name: "Wszystkie lekcje", exact: true }).click();
  await expect(page).toHaveURL(/\/programowanie-aplikacji-internetowych\/$/);
  await expect(page.locator(".php-lesson-link")).toHaveCount(15);
  for (const href of await page.locator(".php-lesson-link").evaluateAll(links => links.map(link => link.getAttribute("href")))) {
    expect(href).toMatch(/^\/programowanie-aplikacji-internetowych\/[a-z-]+\/?$/);
  }
});

test("static compatibility redirect also works without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/php/funkcje-podstawy/");
  await expect(page).toHaveURL(/\/programowanie-aplikacji-internetowych\/funkcje-podstawy\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Funkcje: definicja i wywołanie");
  await context.close();
});

test("arrays lesson is reachable before foreach and its task and quiz unlock completion", async ({ page }) => {
  await page.goto("/programowanie-aplikacji-internetowych/");
  await page.getByRole("link", { name: /Tablice \(arrays\) w PHP/ }).click();
  await expect(page).toHaveURL(/\/tablice\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Tablice (arrays) w PHP");
  const task = page.locator("#zadanie");
  await expect(task).toContainText("Lista zakupów i karta produktu");
  await task.getByText("Pokaż rozwiązanie i porównaj", { exact: true }).click();
  await expect(task).toContainText("Notes: 36 zł");
  const completion = page.getByRole("region", { name: "Zaliczenie lekcji", exact: true });
  await expect(completion.getByRole("button", { name: "Zapisz zaliczenie lekcji" })).toBeDisabled();
  const quiz = page.locator("#quiz");
  for (const [i, answer] of [0, 1, 2, 0, 2].entries()) await quiz.locator("fieldset").nth(i).getByRole("radio").nth(answer).check();
  await quiz.getByRole("button", { name: "Sprawdź odpowiedzi", exact: true }).click();
  await expect(quiz).toContainText("Wynik: 5/5");
  await page.getByRole("checkbox", { name: "Wykonałem/am zadanie i rozumiem rozwiązanie." }).check();
  await completion.getByRole("button", { name: "Zapisz zaliczenie lekcji" }).click();
  await page.reload();
  await expect(page.getByRole("region", { name: "Zaliczenie lekcji", exact: true })).toContainText("Lekcja zaliczona!");
  await page.getByRole("navigation", { name: "Nawigacja pomiędzy lekcjami" }).getByRole("link", { name: /Następna/ }).click();
  await expect(page).toHaveURL(/\/foreach\/$/);
});

for (const width of [375, 1024, 1440]) {
  test(`tutorial directory, search and current lesson work at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(() => localStorage.setItem("classhub-php-completed-materials-v2", JSON.stringify(["pierwszy-program"])));
    await page.goto("/programowanie-aplikacji-internetowych/tablice/");
    const sidebar = page.getByRole("complementary", { name: "Plan kursu" });
    if (width < 900) {
      await expect(sidebar.getByRole("navigation")).toBeHidden();
      await sidebar.getByRole("button", { name: /Spis tematów/ }).click();
    }
    const topics = sidebar.getByRole("navigation", { name: "Spis lekcji przedmiotu" });
    await expect(topics.getByRole("heading")).toHaveCount(4);
    await expect(topics.locator('[aria-current="page"]')).toHaveText(/Tablice/);
    await expect(topics.getByRole("link").first()).toContainText("Pierwszy");
    await expect(topics.getByLabel("Zaliczona")).toHaveCount(1);
    const search = sidebar.getByRole("searchbox", { name: "Szukaj tematu" });
    await search.fill("tablice");
    // Also finds foreach: its description mentions arrays (tablice).
    await expect(topics.getByRole("link")).toHaveCount(2);
    await expect(topics.locator('[aria-current="page"]')).toHaveText(/Tablice/);
    await search.fill("xyz-brak-tematu");
    await expect(sidebar.getByRole("status")).toHaveText(/Brak tematów/);
    await sidebar.getByRole("button", { name: "Wyczyść wyszukiwanie" }).click();
    await expect(topics.getByRole("link")).toHaveCount(15);
    if (width < 900) {
      await sidebar.getByRole("button", { name: /Spis tematów/ }).click();
      await expect(topics).toBeHidden();
    }
    if (width === 1440) {
      const outline = page.getByRole("navigation", { name: "Na tej stronie" });
      await expect(outline).toBeVisible();
      await outline.getByRole("link", { name: "Zadanie praktyczne" }).click();
      await expect(page).toHaveURL(/#zadanie$/);
      await expect(page.locator("#zadanie")).toBeVisible();
    }
    await page.getByRole("navigation", { name: "Szybka nawigacja lekcji" }).getByRole("link", { name: /Następna/ }).click();
    await expect(page).toHaveURL(/\/foreach\/$/);
  });
}
