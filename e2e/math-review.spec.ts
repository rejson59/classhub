import { expect, test } from "@playwright/test";

for (const width of [320, 768, 1440]) {
  test(`math review fits ${width}px and example can be opened`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/matematyka/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Matematyka");
    const dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
    const example = page.locator("details.math-example").first();
    await example.locator("summary").click();
    await expect(example).toContainText("−14/3");
  });
}

test("math quiz checks answers and can be reset", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/matematyka/");
  const choices = [1, 0, 1, 0, 1, 1, 0, 1];
  for (let i = 0; i < choices.length; i++) {
    await page.locator(`input[name="math-${i}"]`).nth(choices[i]).check();
  }
  await page.getByRole("button", { name: "Sprawdź odpowiedzi" }).click();
  await expect(page.getByText("Twój wynik: 8/8")).toBeVisible();
  await page.getByRole("button", { name: "Rozwiąż ponownie" }).click();
  await expect(page.getByText("Odpowiedzi: 0/8")).toBeVisible();
});
