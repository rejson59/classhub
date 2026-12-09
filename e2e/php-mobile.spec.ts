import { expect, test } from "@playwright/test";

for (const width of [320, 375, 768, 1440]) {
  test(`PHP course and lesson fit a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    for (const path of ["/php/", "/php/pierwszy-program/"]) {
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
  await page.goto("/php/pierwszy-program/");
  const example = page.locator("figure.php-code").filter({ has: page.getByRole("button", { name: "Kopiuj kod" }) }).first();
  const source = await example.locator("pre code").textContent();
  expect(source).toContain("\n");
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
  await page.goto("/php/warunki/");
  const example = page.locator("figure.php-code").filter({ has: page.getByRole("button", { name: "Kopiuj kod" }) }).first();
  const source = await example.locator("pre code").textContent();
  expect(source).toContain("\n    ");
  await example.getByRole("button", { name: "Kopiuj kod" }).click();
  const field = example.getByRole("textbox", { name: /Kod źródłowy/ });
  await expect(field).toHaveValue(source!);
  await example.getByRole("button", { name: "Zaznacz cały kod" }).click();
  const selection = await field.evaluate((el: HTMLTextAreaElement) => ({ start: el.selectionStart, end: el.selectionEnd, length: el.value.length }));
  expect(selection).toEqual({ start: 0, end: selection.length, length: selection.length });
});
