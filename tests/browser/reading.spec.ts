import { expect, test } from "@playwright/test";

test("publication titles fit a phone and contents stay inside the fold", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/publications");
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );

  await page.goto("/issues");
  await page.locator(".magazine").first().click();
  for (const width of [375, 768, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(
      await heading.evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
  }
});

test("clearing a restored publication filter resets results and URL", async ({
  page,
}) => {
  await page.goto("/archive");
  const rows = page.locator("[data-filter-item]:visible");
  const total = await rows.count();
  const publication = page.getByRole("combobox", { name: "Publication" });
  await publication.selectOption({ index: 1 });
  await expect(page).toHaveURL(/publication=/);
  await page.reload();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(rows).toHaveCount(total);
  await expect(page).not.toHaveURL(/publication=/);
  await expect(publication).toBeFocused();
});

test("Studio shows validation in the modal and restores keyboard focus", async ({
  page,
}) => {
  await page.goto("/studio");
  const trigger = page.getByRole("button", { name: /New article/ });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  const slug = dialog.getByLabel(/URL slug/);
  await expect(slug).toBeFocused();
  await slug.fill("INVALID INPUT");
  await dialog.getByRole("button", { name: "Create draft" }).click();
  await expect(dialog.getByRole("alert")).toContainText("lowercase slug");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});
