// lib/env.ts — centralized env access
export const env = {
  databaseUrl: process.env.DATABASE_URL!,
  authSecret: process.env.AUTH_SECRET!,
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
  isDev: process.env.NODE_ENV === "development",
};
