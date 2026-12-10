export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside style={{ width: "220px", background: "#263238", color: "#fff", padding: "1rem" }}>
        <h3>Dashboard</h3>
        <ul>
          <li>Overview</li>
          <li>Analytics</li>
          <li>Users</li>
        </ul>
      </aside>
      <main style={{ flex: 1, padding: "1rem" }}>{children}</main>
    </div>
  );
}
