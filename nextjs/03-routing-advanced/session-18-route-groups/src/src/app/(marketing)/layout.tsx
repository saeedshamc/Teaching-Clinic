export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header style={{ background: "#e3f2fd", padding: "1rem" }}>
        Marketing Header — Home | About | Blog
      </header>
      <main style={{ padding: "1rem" }}>{children}</main>
      <footer style={{ background: "#f5f5f5", padding: "1rem" }}>Marketing Footer</footer>
    </div>
  );
}
