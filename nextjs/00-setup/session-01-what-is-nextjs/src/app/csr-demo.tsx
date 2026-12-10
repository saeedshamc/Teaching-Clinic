// app/csr-demo.tsx — Client Component example ("use client")
"use client";

import { useState } from "react";

export default function CSRDemo() {
  const [count, setCount] = useState(0);
  // This renders on client only — HTML initially has count=0
  return (
    <div>
      <p>Client-side count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
    </div>
  );
}
