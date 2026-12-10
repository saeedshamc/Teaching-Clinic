export default function AboutPage() {
  return (
    <main className="container">
      <h1>دربارهٔ وبلاگ</h1>
      <p style={{ lineHeight: 2, color: "#334155" }}>
        این وبلاگ با Next.js 15 و App Router ساخته شده است. پست‌ها به‌صورت Markdown نوشته می‌شوند
        و در buildtime به HTML تبدیل می‌شوند. این پروژه نمونه‌ای از SSG، dynamic routes و
        Metadata API است.
      </p>
      <p style={{ marginTop: "1rem" }}>
        <a href="/">← بازگشت به پست‌ها</a>
      </p>
    </main>
  );
}
