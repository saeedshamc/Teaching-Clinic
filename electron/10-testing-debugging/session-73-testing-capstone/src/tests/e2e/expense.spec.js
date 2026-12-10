const { test, expect } = require("@playwright/test");
const path = require("path");

const APP_PATH = path.join(__dirname, "..", "..");

test.describe("Expense Tracker E2E", () => {
  let electronApp, window;

  test.beforeAll(async () => {
    const { _electron: electron } = require("@playwright/test");
    electronApp = await electron.launch({ args: [APP_PATH] });
    window = await electronApp.firstWindow();
  });

  test.afterAll(async () => {
    await electronApp.close();
  });

  test("app launches with correct title", async () => {
    await expect(window).toHaveTitle(/Expense Tracker/);
  });

  test("categories are loaded", async () => {
    const options = await window.locator("#category option").allTextContents();
    expect(options).toContain("food");
    expect(options).toContain("transport");
  });

  test("add expense and see it in list", async () => {
    await window.fill("#amount", "25.50");
    await window.selectOption("#category", "food");
    await window.fill("#desc", "Test lunch");
    await window.click("text=Add");
    await expect(window.locator(".expense", { hasText: "Test lunch" })).toBeVisible();
  });

  test("summary updates after adding", async () => {
    await expect(window.locator(".stat").first()).toContainText("$");
  });

  test("delete expense", async () => {
    const expense = window.locator(".expense", { hasText: "Test lunch" });
    await expense.locator(".del").click();
    await expect(window.locator(".expense", { hasText: "Test lunch" })).toHaveCount(0);
  });

  test("invalid amount shows error", async () => {
    await window.fill("#amount", "-5");
    await window.click("text=Add");
    await expect(window.locator("#result")).toContainText("ERR");
  });
});
