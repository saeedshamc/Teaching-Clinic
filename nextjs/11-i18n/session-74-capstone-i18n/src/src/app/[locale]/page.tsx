import { getTranslations, getFormatter } from "next-intl/server";
import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return {
    alternates: {
      languages: { en: "/en", fa: "/fa", "x-default": "/en" },
    },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations("home");
  const format = await getFormatter();
  const now = new Date();
  const price = 12500;

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">{t("title")}</h1>
      <p className="mt-4 text-lg">{t("welcome")}</p>
      <div className="mt-6 space-y-2 text-gray-600">
        <p>{t("date")}: {format.dateTime(now, { dateStyle: "full" })}</p>
        <p>{t("price")}: {format.number(price)} {t("currency")}</p>
      </div>
      <nav className="mt-8 flex gap-4">
        <Link href="/" locale="en" className="text-blue-600">English</Link>
        <Link href="/" locale="fa" className="text-blue-600">فارسی</Link>
      </nav>
    </main>
  );
}
