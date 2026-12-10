import { users } from "@/lib/data";

export default function UsersPage() {
  return (
    <div className="shell">
      <aside className="sidebar">
        <h1>پنل مدیریت</h1>
        <a href="/">داشبورد</a>
        <a href="/users" className="active">کاربران</a>
      </aside>
      <main className="main">
        <h2 style={{ marginBottom: "1.5rem" }}>مدیریت کاربران</h2>
        <div className="panel">
          <table>
            <thead>
              <tr><th>#</th><th>نام</th><th>ایمیل</th><th>نقش</th><th>عضویت</th></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td><td>{u.name}</td><td>{u.email}</td>
                  <td>{u.role}</td><td>{u.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
