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
      `${ROOT}bramki-logiczne/bramki-pochodne/`,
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

test("the subject card links to two chapters", async ({ page }) => {
  await page.goto("/");
  const card = page.getByRole("link", { name: /Podstawy informatyki/ });
  await expect(card).toBeVisible();
  await card.click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Podstawy informatyki");
  await expect(page.getByRole("link", { name: /Otwórz rozdział/ }).first()).toBeVisible();
});

test("number converter updates every base and reports invalid digits", async ({ page }) => {
  await page.goto(`${ROOT}systemy-liczbowe/`);
  const converter = page.locator(".pi-tool").filter({ hasText: "Zamień liczbę między systemami" }).first();
  const input = converter.getByLabel("Liczba do zamiany");
  await input.fill("11001");
  await expect(converter.locator(".pi-result").first()).toContainText("25");
  await expect(converter.locator(".pi-result").nth(3)).toContainText("19");
  await input.fill("102");
  await expect(converter.getByText(/Cyfra „2” nie istnieje/)).toBeVisible();
});

test("lesson exercise accepts a correct base answer and the quiz unlocks completion", async ({ page }) => {
  await page.goto(`${ROOT}systemy-liczbowe/pozycyjne/`);
  const exercise = page.locator(".pi-exercise");
  await exercise.getByLabel(/Odpowiedź w systemie dziesiątkowym/).fill("53");
  await exercise.getByRole("button", { name: "Sprawdź" }).click();
  await expect(exercise.getByText(/Dobrze!/)).toBeVisible();

  const choices = [2, 2, 1, 2];
  for (let i = 0; i < choices.length; i++) {
    await page.locator(`input[name="pi-question-${i}"]`).nth(choices[i]).check();
  }
  await page.getByRole("button", { name: /Sprawdź odpowiedzi/ }).click();
  await expect(page.getByText(/lekcja zaliczona/)).toBeVisible();
  await expect(page.getByText(/Wynik: 4\/4/)).toBeVisible();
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
  await expect(panel.getByText("Cout — przeniesienie")).toBeVisible();
  await expect(panel.locator(".pi-output").nth(1)).toContainText("1");
  await expect(panel.locator(".pi-output").first()).toContainText("0");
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
  await page.goto(`${ROOT}bramki-logiczne/tablice-prawdy/`);
  const explorer = page.locator(".pi-tool").filter({ hasText: "Zbuduj własną tablicę prawdy" });
  const first = explorer.getByRole("button", { name: /Wiersz 1:/ });
  const last = explorer.getByRole("button", { name: /Wiersz 16:/ });
  await first.click();
  await last.click();
  await expect(explorer.locator(".pi-explorer-summary")).toContainText("¬a·¬b·¬c·¬d + a·b·c·d");
});
