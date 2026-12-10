const { test, expect } = require("./fixtures");

test.describe("App launch", () => {
  test("window opens with correct title", async ({ window }) => {
    await expect(window).toHaveTitle(/Calculator/);
  });

  test("main UI elements are visible", async ({ window }) => {
    await expect(window.locator("#a")).toBeVisible();
    await expect(window.locator("#b")).toBeVisible();
    await expect(window.locator("#add-btn")).toBeVisible();
    await expect(window.locator("#nt")).toBeVisible();
  });
});

test.describe("Calculator", () => {
  test("adds two numbers", async ({ window }) => {
    await window.fill("#a", "10");
    await window.fill("#b", "5");
    await window.click("#add-btn");
    await expect(window.locator("#result")).toHaveText("15");
  });

  test("handles decimal numbers", async ({ window }) => {
    await window.fill("#a", "2.5");
    await window.fill("#b", "3.5");
    await window.click("#add-btn");
    await expect(window.locator("#result")).toHaveText("6");
  });

  test("shows error for invalid input", async ({ window }) => {
    await window.fill("#a", "abc");
    await window.click("#add-btn");
    await expect(window.locator("#result")).toContainText("ERR");
  });
});

test.describe("Notes", () => {
  test("adds a note", async ({ window }) => {
    await window.fill("#nt", "Test note");
    await window.click("#add-note");
    await expect(window.locator(".note").first()).toContainText("Test note");
  });

  test("deletes a note", async ({ window }) => {
    await window.fill("#nt", "To delete");
    await window.click("#add-note");
    const note = window.locator(".note", { hasText: "To delete" });
    await note.locator(".del").click();
    await expect(window.locator(".note", { hasText: "To delete" })).toHaveCount(0);
  });

  test("empty note is not added", async ({ window }) => {
    const before = await window.locator(".note").count();
    await window.fill("#nt", "   ");
    await window.click("#add-note");
    const after = await window.locator(".note").count();
    expect(after).toBe(before);
  });
});
