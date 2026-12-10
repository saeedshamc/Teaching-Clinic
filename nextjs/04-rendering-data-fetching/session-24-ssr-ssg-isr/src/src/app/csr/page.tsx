"use client";

import { useEffect, useState } from "react";

// CSR — client-side only
export default function CSRPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/data")
      .then(r => r.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading client-side...</p>;
  return <div><h1>CSR</h1><pre>{JSON.stringify(data, null, 2)}</pre></div>;
}
