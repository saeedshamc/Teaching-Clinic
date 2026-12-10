import { getTranslations } from "next-intl/server";

export default async function HomePage() {
  const t = await getTranslations("home");
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">{t("title")}</h1>
      <p className="mt-4">{t("welcome")}</p>
      <p className="text-gray-600">{t("description")}</p>
    </main>
  );
}
