# جلسه ۷۵ — Testing مقدمه با Vitest

## اهداف یادگیری
- Vitest را در Next.js تنظیم کنید.
- unit test برای function بنویسید.
- component را با React Testing Library تست کنید.

## پیش‌نیازها
- جلسه ۷۴

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### نصب
```bash
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

### vitest.config.ts
```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: { environment: "jsdom", setupFiles: "./vitest.setup.ts" },
});
```

### تست ساده
```ts
import { describe, it, expect } from "vitest";

function add(a: number, b: number) { return a + b; }

describe("add", () => {
  it("adds two numbers", () => {
    expect(add(1, 2)).toBe(3);
  });
});
```

### اجرا
```bash
npx vitest run
```

## کد جلسه
`src/` — Vitest setup + tests.

## جمع‌بندی
Vitest = سریع و سازگار با Vite. جلسهٔ بعد React Testing Library.
