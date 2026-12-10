# جلسه ۴۵ — Zustand

## اهداف یادگیری
- Zustand store بسازید.
- selector برای re-render بهینه استفاده کنید.
- با Next.js App Router ادغام کنید.

## پیش‌نیازها
- جلسه ۴۴

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### نصب
```bash
npm install zustand
```

### ساخت store
```ts
// store/useStore.ts
"use client";
import { create } from "zustand";

interface AppState {
  count: number;
  inc: () => void;
  dec: () => void;
  reset: () => void;
}

export const useStore = create<AppState>((set) => ({
  count: 0,
  inc: () => set((s) => ({ count: s.count + 1 })),
  dec: () => set((s) => ({ count: s.count - 1 })),
  reset: () => set({ count: 0 }),
}));
```

### استفاده
```tsx
const count = useStore((s) => s.count);
const inc = useStore((s) => s.inc);
```

### چرا Zustand؟
- بدون Provider — مستقیم import
- selector → فقط component های مرتبط re-render
- middleware: persist, devtools, immer

### persist
```ts
import { persist } from "zustand/middleware";
export const useStore = create(persist((set) => ({...}), { name: "app" }));
```

## کد جلسه
`src/` — counter با Zustand.

## جمع‌بندی
Zustand = ساده و قدرتمند. جلسهٔ بعد React Hook Form.
