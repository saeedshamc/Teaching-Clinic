export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <form className="bg-white border rounded-lg p-8 w-80 space-y-4">
        <h1 className="text-2xl font-bold">Login</h1>
        <input name="email" type="email" placeholder="Email" required className="w-full border p-2 rounded" />
        <input name="password" type="password" placeholder="Password" required className="w-full border p-2 rounded" />
        <button className="w-full bg-blue-600 text-white py-2 rounded">Sign in</button>
      </form>
    </main>
  );
}
