import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
          <Link href="/" style={{ marginRight: "1rem" }}>Home</Link>
          <Link href="/about" style={{ marginRight: "1rem" }}>About</Link>
          <Link href="/blog" style={{ marginRight: "1rem" }}>Blog</Link>
          <Link href="/products/1">Product 1</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
