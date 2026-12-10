import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: {
      languages: {
        en: "/en",
        fa: "/fa",
        "x-default": "/en",
      },
    },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations("home");
  const dir = locale === "fa" ? "rtl" : "ltr";

  return (
    <main dir={dir} className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">{t("title")}</h1>
      <p className="mt-4">{t("welcome")}</p>
      <nav className="mt-8 flex gap-4">
        <a href="/en" className="text-blue-600">English</a>
        <a href="/fa" className="text-blue-600">فارسی</a>
      </nav>
    </main>
  );
}
