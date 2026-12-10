export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">Welcome / خوش آمدید</h1>
      <p className="text-gray-600 mb-8">Locale: {locale}</p>
      <nav className="flex gap-4">
        <a href="/fa" className="text-blue-600">فارسی</a>
        <a href="/en" className="text-blue-600">English</a>
      </nav>
    </main>
  );
}
