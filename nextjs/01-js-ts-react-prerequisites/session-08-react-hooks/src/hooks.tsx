"use client";

"use client";

import { useState, useEffect, useMemo, useCallback } from "react";

// Counter.tsx
export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <button onClick={() => setCount(c => c - 1)}>-</button>
    </div>
  );
}

// useFetch.ts — custom hook
export function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(url)
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(d => !cancelled && setData(d))
      .catch(e => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [url]);

  return { data, loading, error };
}

// UserListClient.tsx — uses useFetch
interface User { id: number; name: string }
export function UserListClient() {
  const { data: users, loading, error } = useFetch<User[]>("/api/users");
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <ul>{users?.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}

// ExpensiveList.tsx — useMemo demo
export function ExpensiveList({ items }: { items: number[] }) {
  const sorted = useMemo(() => [...items].sort((a, b) => b - a), [items]);
  const total = useMemo(() => items.reduce((a, b) => a + b, 0), [items]);
  return <div><p>Total: {total}</p><p>Sorted: {sorted.join(", ")}</p></div>;
}
