export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // در اپ واقعی: session + role check
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-900 text-white p-4">
        <h2 className="text-xl font-bold mb-6">Admin</h2>
        <nav className="space-y-2">
          <a href="/admin" className="block py-2">Dashboard</a>
          <a href="/admin/users" className="block py-2">Users</a>
          <a href="/admin/settings" className="block py-2">Settings</a>
        </nav>
      </aside>
      <div className="flex-1 p-8">{children}</div>
    </div>
  );
}
