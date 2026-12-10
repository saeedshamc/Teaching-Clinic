export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
          <strong>My App</strong> — Root Layout
        </header>
        <main style={{ padding: "1rem" }}>{children}</main>
        <footer style={{ padding: "1rem", borderTop: "1px solid #ccc" }}>Footer</footer>
      </body>
    </html>
  );
}
