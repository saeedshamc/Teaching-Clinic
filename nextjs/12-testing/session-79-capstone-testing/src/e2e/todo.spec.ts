import { test, expect } from "@playwright/test";

test("can add todo", async ({ page }) => {
  await page.goto("/");
  await page.fill("input[placeholder='Add task...']", "E2E task");
  await page.click("button:has-text('Add')");
  await expect(page.getByText("E2E task")).toBeVisible();
});
