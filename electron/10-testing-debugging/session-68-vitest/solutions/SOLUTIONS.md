# پاسخ‌ها

## آسان
1. `expect(formatCurrency(10, "JPY")).toBe("JPY10.00")`
2. در vitest.config.js: `include: ["src/main/services/**", "src/renderer/**"]`

## متوسط
3. ```js
   vi.mock("electron", () => ({
     ipcMain: { handle: vi.fn(), on: vi.fn() },
     BrowserWindow: vi.fn(),
     app: { whenReady: vi.fn(() => Promise.resolve()), on: vi.fn() },
   }));
   ```
4. ```js
   import { ipcMain } from "electron";
   // بعد از import main/index.js:
   const handler = ipcMain.handle.mock.calls.find(c=>c[0]==="calc:add")[1];
   expect(await handler({},2,3)).toBe(5);
   ```

## سخت
5. mock `contextBridge` و `ipcRenderer`، سپس preload.js را import و verify کنید که `exposeInMainWorld` با object درست صدا زده شده.
6. `expect(formatCurrency(99.99)).toMatchSnapshot()`
