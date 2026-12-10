export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
          <strong>Blog Dashboard</strong>
        </header>
        {children}
        <footer style={{ padding: "1rem", borderTop: "1px solid #ccc", marginTop: "2rem" }}>
          © 2024 Blog
        </footer>
      </body>
    </html>
  );
}
