import { Suspense } from "react";

async function getSlowData(label: string, delay: number) {
  await new Promise(r => setTimeout(r, delay));
  return `${label} loaded after ${delay}ms`;
}

async function SlowWidgetA() {
  const data = await getSlowData("Widget A", 1500);
  return <div style={{ padding: "1rem", background: "#e3f2fd" }}>{data}</div>;
}

async function SlowWidgetB() {
  const data = await getSlowData("Widget B", 3000);
  return <div style={{ padding: "1rem", background: "#f3e5f5" }}>{data}</div>;
}

function Skeleton() {
  return <div style={{ padding: "1rem", background: "#eee" }}>Loading...</div>;
}

export default function Page() {
  return (
    <main>
      <h1>Streaming Demo</h1>
      <p>Header renders instantly</p>

      {/* هر کدام جداگانه stream می‌شوند */}
      <Suspense fallback={<Skeleton />}>
        <SlowWidgetA />
      </Suspense>

      <Suspense fallback={<Skeleton />}>
        <SlowWidgetB />
      </Suspense>

      <footer>Footer — also instant</footer>
    </main>
  );
}
