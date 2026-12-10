export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">E2E Test App</h1>
      <form className="mt-6 space-y-4">
        <input name="title" placeholder="Task title" className="border rounded px-3 py-2" />
        <button type="submit" className="bg-blue-600 text-white rounded px-4 py-2">Add</button>
      </form>
      <ul id="tasks" className="mt-6 space-y-2"></ul>
    </main>
  );
}
