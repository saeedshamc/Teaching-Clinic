# پاسخ‌ها

## آسان
1. ```js
   test("screenshot", async ({ window }) => {
     await window.screenshot({ path: "test-results/app.png", fullPage: true });
   });
   ```
2. ```js
   await window.setViewportSize({ width: 400, height: 300 });
   await expect(window.locator(".card")).toBeVisible();
   ```

## متوسط
3. ```js
   const version = await electronApp.evaluate(async ({ app }) => app.getVersion());
   expect(version).toBe("1.0.0");
   ```
4. ```js
   await window.fill("#a", "notanumber");
   await window.click("#add-btn");
   await expect(window.locator("#result")).toContainText("ERR");
   ```

## سخت
5. ```js
   await expect(window).toHaveScreenshot("app.png", { maxDiffPixels: 100 });
   ```
6. `electronApp.waitForEvent("window")` برای window جدید + `firstWindow` برای اصلی.
