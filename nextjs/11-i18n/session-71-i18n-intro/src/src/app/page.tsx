import { t, getMessages } from "@/i18n";
import type { Locale } from "@/i18n/config";

export default function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">{t("en", "home.title")}</h1>
      <p>{t("en", "home.welcome")}</p>
    </main>
  );
}
