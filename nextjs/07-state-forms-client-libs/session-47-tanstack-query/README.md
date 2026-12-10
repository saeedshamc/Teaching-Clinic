# جلسه ۴۷ — TanStack Query

## اهداف یادگیری
- QueryClient و QueryClientProvider را تنظیم کنید.
- `useQuery` برای fetch و `useMutation` برای update استفاده کنید.
- cache، loading و error states را مدیریت کنید.

## پیش‌نیازها
- جلسه ۴۶

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### نصب
```bash
npm install @tanstack/react-query
```

### Provider در layout
```tsx
"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const queryClient = new QueryClient();
export function Providers({ children }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
```

### useQuery
```tsx
const { data, isLoading, error } = useQuery({
  queryKey: ["users"],
  queryFn: () => fetch("/api/users").then(r => r.json()),
});
```

### useMutation
```tsx
const mutation = useMutation({
  mutationFn: (newUser) => fetch("/api/users", { method: "POST", body: JSON.stringify(newUser) }),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
});
```

### چرا TanStack Query؟
- caching خودکار، retry، background refetch
- stale-while-revalidate
- pagination و infinite scroll

## کد جلسه
`src/` — لیست کاربران با TanStack Query.

## جمع‌بندی
TanStack Query = data fetching حرفه‌ای. جلسهٔ بعد Capstone فاز ۵ (state/forms).
