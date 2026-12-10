import { cookies, headers } from "next/headers";

export const dynamic = "force-dynamic";

export default async function DynamicPage() {
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme")?.value || "light";
  const sessionId = cookieStore.get("session")?.value;

  const headerList = await headers();
  const userAgent = headerList.get("user-agent") || "unknown";
  const ip = headerList.get("x-forwarded-for") || "unknown";

  return (
    <main>
      <h1>Dynamic APIs Demo</h1>
      <dl>
        <dt>Theme (cookie):</dt><dd>{theme}</dd>
        <dt>Session ID:</dt><dd>{sessionId || "none"}</dd>
        <dt>User Agent:</dt><dd>{userAgent.slice(0, 60)}...</dd>
        <dt>IP:</dt><dd>{ip}</dd>
        <dt>Time:</dt><dd>{new Date().toISOString()}</dd>
      </dl>
    </main>
  );
}
