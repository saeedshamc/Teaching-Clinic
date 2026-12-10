export default async function AdminDashboard() {
  // در اپ واقعی: const stats = await db.user.count() و غیره
  const stats = [
    { label: "Users", value: 128 },
    { label: "Orders", value: 342 },
    { label: "Revenue", value: "$12,400" },
  ];

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-white border rounded-lg p-6">
            <p className="text-gray-500 text-sm">{s.label}</p>
            <p className="text-3xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
