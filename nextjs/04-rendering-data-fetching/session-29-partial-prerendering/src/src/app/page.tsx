import { Suspense } from "react";

async function getUserData() {
  await new Promise(r => setTimeout(r, 1000));
  return { name: "Ali", role: "admin", lastLogin: new Date().toISOString() };
}

async function UserWidget() {
  const user = await getUserData();
  return (
    <div style={{ padding: "1rem", border: "1px solid #ccc" }}>
      <h3>{user.name}</h3>
      <p>Role: {user.role}</p>
      <p>Last login: {user.lastLogin}</p>
    </div>
  );
}

function Skeleton() {
  return <div style={{ padding: "1rem", background: "#f0f0f0" }}>Loading user...</div>;
}

export default function Dashboard() {
  return (
    <main>
      {/* Static shell — prerendered */}
      <header style={{ padding: "1rem", background: "#333", color: "#fff" }}>
        <h1>Dashboard</h1>
        <nav>Home | Settings | Profile</nav>
      </header>

      {/* Static sidebar */}
      <aside style={{ width: "200px", float: "left", padding: "1rem" }}>
        <ul>
          <li>Overview</li>
          <li>Analytics</li>
          <li>Reports</li>
        </ul>
      </aside>

      {/* Dynamic hole — streamed */}
      <section style={{ marginLeft: "220px", padding: "1rem" }}>
        <Suspense fallback={<Skeleton />}>
          <UserWidget />
        </Suspense>
      </section>

      {/* Static footer */}
      <footer style={{ padding: "1rem", borderTop: "1px solid #ccc" }}>
        © 2024 My App
      </footer>
    </main>
  );
}
