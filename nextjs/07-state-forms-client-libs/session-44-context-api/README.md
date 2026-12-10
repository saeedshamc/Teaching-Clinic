# جلسه ۴۴ — Context API و State Management

## اهداف یادگیری
- React Context را بسازید و استفاده کنید.
- Provider و Consumer pattern را بفهمید.
- چه زمانی Context کافی است و چه زمانی Zustand لازم است.

## پیش‌نیازها
- جلسه ۴۳

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### Context چیست؟
راهی برای پاس دادن داده از بالا به پایین بدون prop drilling.

### ساخت Context
```tsx
// contexts/ThemeContext.tsx
"use client";
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext<{ dark: boolean; toggle: () => void } | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  const toggle = () => setDark(!dark);
  return <ThemeContext.Provider value={{ dark, toggle }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
```

### استفاده در layout
```tsx
<ThemeProvider><body>{children}</body></ThemeProvider>
```

### محدودیت‌ها
- هر تغییر در value → همه consumer ها re-render
- برای state پیچیده، Zustand بهتر است

## کد جلسه
`src/` — ThemeContext + toggle.

## جمع‌بندی
Context برای state سراسری ساده. جلسهٔ بعد Zustand.
