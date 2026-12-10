export default function RootLayout({
  children,
  analytics,
  team,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  team: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>Dashboard</header>
        <main>{children}</main>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", padding: "1rem" }}>
          <section>{analytics}</section>
          <section>{team}</section>
        </div>
      </body>
    </html>
  );
}
