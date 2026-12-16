import { expect, test } from "@playwright/test";

const ROOT = "/podstawy-informatyki/";

for (const width of [320, 768, 1440]) {
  test(`informatics pages fit a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    for (const path of [
      ROOT,
      `${ROOT}systemy-liczbowe/`,
      `${ROOT}systemy-liczbowe/binarny-na-dziesietny/`,
      `${ROOT}bramki-logiczne/`,
      `${ROOT}bramki-logiczne/wyrazenia-i-tautologie/`,
      `${ROOT}bramki-logiczne/od-wzoru-do-schematu/`,
      `${ROOT}bramki-logiczne/bramki-pochodne/`,
      `${ROOT}uklady-cyfrowe/`,
      ...["uklady-kombinacyjne", "sumatory", "multipleksery-i-dekodery", "przerzutniki-i-rejestry", "liczniki"].map(id => `${ROOT}uklady-cyfrowe/${id}/`),
    ]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const sizes = await page.evaluate(() => ({
        width: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(sizes.scrollWidth, `horizontal overflow on ${path}`).toBeLessThanOrEqual(sizes.width);
    }
  });
}

test("the subject card links to three chapters", async ({ page }) => {
  await page.goto("/");
  const card = page.getByRole("link", { name: /Podstawy informatyki/ });
  await expect(card).toBeVisible();
  await card.click();
  await expect(page.getByRole("heading", { level: 1, name: "Podstawy informatyki" })).toBeVisible();
  await expect(page.locator("main").getByRole("heading", { name: "Systemy liczbowe", exact: true })).toBeVisible();
  await expect(page.locator("main").getByRole("heading", { name: "Bramki logiczne", exact: true }).first()).toBeVisible();
});

test("digital chapter is linked from the subject and the gate chapter", async ({ page }) => {
  await page.goto(ROOT);
  const chapter = page.locator("article.pi-chapter").filter({ hasText: "Układy cyfrowe" });
  await expect(chapter).toContainText("5 lekcji");
  await chapter.getByRole("link", { name: "Otwórz rozdział" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Układy cyfrowe" })).toBeVisible();
  await expect(page.locator(".pi-outline-item")).toHaveCount(5);
  await page.goto(`${ROOT}bramki-logiczne/`);
  await page.getByRole("link", { name: "Otwórz rozdział 3" }).click();
  await expect(page).toHaveURL(/uklady-cyfrowe/);
});

test("digital routing, sampled memory and counter wrap behave correctly", async ({ page }) => {
  await page.goto(`${ROOT}uklady-cyfrowe/`);
  const mux = page.getByRole("region", { name: "Multiplekser 2:1", exact: true });
  await expect(mux.locator(".pi-result-big strong")).toHaveText("0");
  await mux.getByRole("button", { name: "S: 0", exact: true }).click();
  await expect(mux.locator(".pi-result-big strong")).toHaveText("1");
  const decoder = page.getByRole("region", { name: "Dekoder 2:4", exact: true });
  await decoder.getByRole("button", { name: "A: 0", exact: true }).click();
  await expect(decoder.getByRole("status")).toContainText("Aktywne Y2");
  const memory = page.getByRole("region", { name: "Przerzutnik D z zezwoleniem", exact: true });
  await memory.getByRole("button", { name: "D: 0", exact: true }).click();
  await expect(memory.getByTestId("memory-q")).toHaveText("0");
  await memory.getByRole("button", { name: "Zbocze zegara ↑", exact: true }).click();
  await expect(memory.getByTestId("memory-q")).toHaveText("1");
  await memory.getByRole("button", { name: "EN: 1", exact: true }).click();
  await memory.getByRole("button", { name: "D: 1", exact: true }).click();
  await memory.getByRole("button", { name: "Zbocze zegara ↑", exact: true }).click();
  await expect(memory.getByTestId("memory-q")).toHaveText("1");
  await memory.getByRole("button", { name: "Reset pamięci", exact: true }).click();
  await expect(memory.getByTestId("memory-q")).toHaveText("0");
  for (let i = 0; i < 15; i++) await page.getByRole("button", { name: "Impuls +1", exact: true }).click();
  await expect(page.getByTestId("counter-bits")).toHaveText("1111");
  await page.getByRole("button", { name: "Impuls +1", exact: true }).click();
  await expect(page.getByTestId("counter-bits")).toHaveText("0000");
  await expect(page.getByText("Przepełnienie: 1111 → 0000", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Impuls +1", exact: true }).click();
  await page.getByRole("button", { name: "Reset licznika", exact: true }).click();
  await expect(page.getByTestId("counter-bits")).toHaveText("0000");
});

test("digital lesson quiz saves independent progress", async ({ page }) => {
  await page.goto(`${ROOT}uklady-cyfrowe/uklady-kombinacyjne/`);
  const quiz = page.locator(".pi-quiz");
  for (const [i, answer] of [0, 2, 1].entries()) {
    await quiz.locator("fieldset").nth(i).getByRole("radio").nth(answer).check();
  }
  await quiz.getByRole("button", { name: "Sprawdź odpowiedzi", exact: true }).click();
  await expect(quiz).toContainText("3/3");
  await page.reload();
  await expect(page.locator(".pi-lesson-label")).toContainText("zaliczona");
  await page.goto(`${ROOT}uklady-cyfrowe/`);
  await expect(page.locator(".pi-outline-item.is-done")).toHaveCount(1);
  await page.goto(`${ROOT}bramki-logiczne/`);
  await expect(page.locator(".pi-outline-item.is-done")).toHaveCount(0);
});

test("number converter updates every base and reports invalid digits", async ({ page }) => {
  await page.goto(`${ROOT}systemy-liczbowe/`);
  const converter = page.locator(".pi-tool").filter({ hasText: "Zamień liczbę między systemami" }).first();
  const input = converter.getByLabel("Liczba do zamiany");
  await input.fill("11001");
  await expect(converter.locator(".pi-result").nth(2)).toContainText("25");
  await expect(converter.locator(".pi-result").nth(3)).toContainText("19");
  await input.fill("102");
  await expect(converter.getByText(/Cyfra „2” nie istnieje/)).toBeVisible();
});

test("lesson exercise accepts a correct base answer and the quiz unlocks completion", async ({ page }) => {
  await page.goto(`${ROOT}systemy-liczbowe/pozycyjne/`);
  const exercise = page.locator("#zadanie");
  await exercise.getByLabel(/Odpowiedź w systemie dziesiątkowym/).fill("53");
  await exercise.getByRole("button", { name: "Sprawdź" }).click();
  await expect(exercise.getByText(/Dobrze!/)).toBeVisible();

  const choices = [2, 2, 1, 2];
  for (let i = 0; i < choices.length; i++) {
    await page.locator(`input[name="pi-question-${i}"]`).nth(choices[i]).check();
  }
  await page.getByRole("button", { name: /Sprawdź odpowiedzi/ }).click();
  await expect(page.getByText("Wynik: 4/4 — lekcja zaliczona!")).toBeVisible();
});

test("logic gate calculator flips inputs and computes the output", async ({ page }) => {
  await page.goto(`${ROOT}bramki-logiczne/bramki-podstawowe/`);
  const calculator = page.locator(".pi-gate-calculator").first();
  const readout = calculator.locator(".pi-expression-readout");
  await expect(readout).toContainText("A · B");
  await expect(readout.locator("strong").last()).toHaveText("0");
  await calculator.getByRole("switch", { name: "Wejście B" }).click();
  await expect(readout.locator("strong").last()).toHaveText("1");
});

test("the adder simulator adds bits and explains why 1 + 1 gives a carry", async ({ page }) => {
  await page.goto(`${ROOT}bramki-logiczne/od-bramek-do-ukladow/`);
  const panel = page.locator(".pi-tool").filter({ hasText: "Sumator pełny" }).first();
  await panel.getByRole("switch", { name: "Wejście A" }).click();
  await panel.getByRole("switch", { name: "Wejście B" }).click();
  const outputs = panel.locator(".pi-output");
  await expect(outputs.first()).toContainText("S — suma");
  await expect(outputs.first().locator("strong")).toHaveText("0");
  await expect(outputs.nth(1).locator("strong")).toHaveText("1");
});

test("expression calculator proves de Morgan's law and rejects broken syntax", async ({ page }) => {
  await page.goto(`${ROOT}bramki-logiczne/prawa-logiki/`);
  const tool = page.locator(".pi-tool").filter({ hasText: "Sprawdź tablicę prawdy" }).last();
  const input = tool.getByLabel("Wyrażenie logiczne");
  await input.fill("¬(a · b)");
  await tool.getByRole("button", { name: "Oblicz" }).click();
  await expect(tool.locator(".pi-expression-results").getByText("0xFFF0")).toBeVisible();
  await input.fill("¬a + ¬b");
  await tool.getByRole("button", { name: "Oblicz" }).click();
  await expect(tool.locator(".pi-expression-results").getByText("0xFFF0")).toBeVisible();
  await input.fill("a +");
  await tool.getByRole("button", { name: "Oblicz" }).click();
  await expect(tool.getByRole("alert")).toContainText("brakuje operandu");
});

test("truth table explorer builds a DNF from clicked rows", async ({ page }) => {
  await page.goto(`${ROOT}bramki-logiczne/`);
  const explorer = page.locator(".pi-tool").filter({ hasText: "Zbuduj własną tablicę prawdy" });
  const summary = explorer.locator(".pi-explorer-summary");
  // a·b is on in the rows 0011, 0111, 1011 and 1111 — four of sixteen.
  await expect(summary).toContainText("4 jedynki");
  expect(await explorer.locator(".pi-truth-toggle.is-one").count()).toBe(4);
  await explorer.getByRole("button", { name: /Wiersz 1:/ }).click();
  expect(await explorer.locator(".pi-truth-toggle.is-one").count()).toBe(5);
  await expect(summary).toContainText("¬a·¬b·¬c·¬d");
  await explorer.getByRole("button", { name: "Reset" }).click();
  expect(await explorer.locator(".pi-truth-toggle.is-one").count()).toBe(4);
  await expect(summary).not.toContainText("¬a·¬b·¬c·¬d");
});

test("value calculator substitutes A/B/C and evaluates gate names", async ({ page }) => {
  await page.goto(`${ROOT}bramki-logiczne/wyrazenia-i-tautologie/`);
  const tool = page.locator(".pi-tool").filter({ hasText: "Podstaw 0 i 1, oblicz wynik" }).first();
  const input = tool.getByLabel("Wyrażenie logiczne");
  await expect(input).toHaveValue("A AND B · ¬C");
  await expect(tool.locator(".pi-result-big strong")).toHaveText("0");
  await expect(tool.locator(".pi-result-big code")).toHaveText("1 AND 0 · ¬1");
  await input.fill("NOT (A AND B)");
  await expect(tool.locator(".pi-result-big strong")).toHaveText("1");
  await input.fill("A +");
  await expect(tool.getByRole("alert")).toContainText("brakuje operandu");
});

test("tautology practice scores answers and explains the mask", async ({ page }) => {
  await page.goto(`${ROOT}bramki-logiczne/wyrazenia-i-tautologie/`);
  const tool = page.locator(".pi-tool").filter({ hasText: "Czy to tautologia?" }).first();
  const check = tool.getByRole("button", { name: "Sprawdź" });
  await expect(check).toBeDisabled();

  const tautologies = new Set(["a+¬a", "a+¬(a·b)+¬a", "¬(a+b)+a+b"]);
  const exprs = await tool.locator("fieldset legend").allInnerTexts();
  for (let i = 0; i < exprs.length; i++) {
    const isTautology = tautologies.has(exprs[i].replace(/\s+/g, "").trim());
    await tool.locator(`input[name="tautology-${i}"]`).nth(isTautology ? 0 : 1).check();
  }
  await expect(check).toBeEnabled();
  await check.click();
  await expect(tool.locator(".pi-quiz-footer")).toContainText("Wynik: 8/8");
  await expect(tool.getByText("0x0000").first()).toBeVisible();
});

test("the new lesson is reachable from the chapter outline", async ({ page }) => {
  await page.goto(`${ROOT}bramki-logiczne/`);
  await page.getByRole("link", { name: /Wyrażenia logiczne i tautologie/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: /Wyrażenia logiczne i tautologie/ })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Zadanie do sprawdzenia" })).toBeVisible();
});

test("drawing walkthrough reveals real gates, resets examples and simulates the completed circuit", async ({ page }) => {
  await page.goto(`${ROOT}bramki-logiczne/`);
  await page.getByRole("link", { name: /Od wzoru do schematu bramek/ }).click();
  const tool = page.getByRole("region", { name: "Od wzoru do schematu — krok po kroku", exact: true });
  await expect(tool.locator(".pi-drawing-gate")).toHaveCount(0);
  await tool.getByRole("button", { name: "Narysuj pierwszą bramkę", exact: true }).click();
  await expect(tool.locator(".pi-drawing-gate")).toHaveCount(1);
  await expect(tool.locator(".pi-drawing-instruction")).toContainText("AND");
  await tool.getByRole("button", { name: "Następny krok", exact: true }).click();
  await expect(tool.locator(".pi-drawing-gate")).toHaveCount(2);
  await expect(tool.locator(".pi-expression-readout strong")).toHaveText("1");
  await tool.getByRole("button", { name: "Wejście C: 1", exact: true }).click();
  await expect(tool.locator(".pi-expression-readout strong")).toHaveText("0");
  await tool.getByRole("button", { name: "Cofnij krok", exact: true }).click();
  await expect(tool.locator(".pi-drawing-gate")).toHaveCount(1);
  await tool.getByLabel("Przykład do narysowania").selectOption("2");
  await expect(tool.locator(".pi-drawing-gate")).toHaveCount(0);
  await tool.getByRole("button", { name: "Pokaż cały schemat", exact: true }).click();
  await expect(tool.locator(".pi-drawing-gate")).toHaveCount(2);
  await expect(tool.locator(".pi-drawing-gate circle")).toHaveCount(1);
  await expect(tool.locator(".pi-drawing-steps li").last()).toContainText("NOT");
  await tool.getByLabel("Przykład do narysowania").selectOption("4");
  await tool.getByRole("button", { name: "Pokaż cały schemat", exact: true }).click();
  await expect(tool.locator(".pi-drawing-gate")).toHaveCount(4);
  await expect(tool.locator(".pi-drawing-instruction")).toContainText("Krok 4/4");
});

test("drawing practice checks choices without pretending to check the paper sketch", async ({ page }) => {
  await page.goto(`${ROOT}bramki-logiczne/od-wzoru-do-schematu/`);
  const tool = page.getByRole("region", { name: "Narysuj układ na kartce", exact: true });
  await expect(tool.getByRole("button", { name: "Sprawdź bramki", exact: true })).toBeDisabled();
  for (let i = 0; i < 3; i++) await tool.locator("select").nth(i).selectOption("AND");
  await tool.getByRole("button", { name: "Sprawdź bramki", exact: true }).click();
  await expect(tool.getByRole("status")).toContainText("Jeszcze nie");
  for (const [i, gate] of ["OR", "NOT", "AND"].entries()) await tool.locator("select").nth(i).selectOption(gate);
  await tool.getByRole("button", { name: "Sprawdź bramki", exact: true }).click();
  await expect(tool.getByRole("status")).toContainText("Dobrze: OR → NOT → AND");
  await tool.getByRole("button", { name: "Porównaj ze schematem rozwiązania", exact: true }).click();
  await expect(tool.locator(".pi-drawing-gate")).toHaveCount(3);
  await expect(tool.getByText(/nie analizuje rysunku na kartce/)).toBeVisible();
});

test("drawing page hydrates without browser errors on a direct visit", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(`${ROOT}bramki-logiczne/od-wzoru-do-schematu/`);
  const tool = page.getByRole("region", { name: "Od wzoru do schematu — krok po kroku", exact: true });
  await tool.getByRole("button", { name: "Narysuj pierwszą bramkę", exact: true }).click();
  await expect(tool.locator(".pi-drawing-gate")).toHaveCount(1);
  expect(errors).toEqual([]);
});
