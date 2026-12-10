import { env } from "@/lib/env";
import { logger } from "@/lib/logger";

export default function Home() {
  logger.info("Page rendered", { env: env.isDev ? "dev" : "prod" });

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-4">Env & Monitoring</h1>
      <p>API URL: {env.apiUrl}</p>
      <p>Mode: {env.isDev ? "Development" : "Production"}</p>
    </main>
  );
}
