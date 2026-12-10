# جلسه ۸ — هوک‌ها: useState، useEffect و friends

## اهداف یادگیری
- `useState` برای state محلی بنویسید.
- `useEffect` برای side effects و fetching استفاده کنید.
- `useMemo` و `useCallback` را بشناسید.
- هوک‌های سفارشی بسازید.

## پیش‌نیازها
- جلسه ۷

## مدت زمان پیشنهادی
۹۰ دقیقه

## توضیح تئوری

### useState
```tsx
const [count, setCount] = useState(0);
const [user, setUser] = useState<User | null>(null);
```
State فقط در Client Component کار می‌کند — در Server Component استفاده نمی‌شود.

### useEffect — side effects
```tsx
useEffect(() => {
  // runs after render
  fetchData();
  return () => cleanup(); // cleanup on unmount
}, [dependency]); // re-runs when dependency changes
```

### الگوی fetch در Client Component
```tsx
"use client";
function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/users")
      .then(r => r.json())
      .then(setUsers)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  return users.map(u => <UserCard key={u.id} user={u} />);
}
```

### useMemo و useCallback
```tsx
const sorted = useMemo(() => users.sort(...), [users]);
const handleClick = useCallback(() => {...}, [dep]);
```
فقط وقتی محاسبه/render سنگین است — در غیر این صورت لازم نیست.

### هوک سفارشی
```tsx
function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initial;
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue] as const;
}
```

## کد جلسه
`src/` — کامپوننت‌های Client با هوک‌ها.

## جمع‌بندی
هوک‌ها state و side effects را در Client Components مدیریت می‌کنند. جلسهٔ بعد اکوسیستم.
