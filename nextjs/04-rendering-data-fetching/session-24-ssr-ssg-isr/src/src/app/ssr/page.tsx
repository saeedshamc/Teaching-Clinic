import { cookies } from "next/headers";

// SSR — dynamic, personalized
export const dynamic = "force-dynamic";

export default async function SSRPage() {
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme")?.value || "light";
  return (
    <main>
      <h1>SSR — personalized</h1>
      <p>Your theme: {theme}</p>
      <p>Time: {new Date().toISOString()}</p>
    </main>
  );
}
