# پاسخ تمرین‌ها — جلسه ۸

## آسان
۱. `function useToggle(initial = false) { const [v, setV] = useState(initial); return [v, () => setV(x => !x)] as const; }`
۲. `useEffect(() => { let c = false; fetch(url).then(...); return () => { c = true; }; }, [url]);`

## متوسط
۳. در README جلسه ۸ مثال کامل آمده — state + useEffect برای localStorage.
۴. `useMemo` مقدار محاسبه‌شده را memoize می‌کند؛ `useCallback` تابع را memoize می‌کند (برای پاس به child یا dependency).

## سخت
۵. ```ts
function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}
```
۶. Server Components روی سرور render می‌شوند و lifecycle مرورگر (useEffect) ندارند — state/effect فقط در Client Components.
