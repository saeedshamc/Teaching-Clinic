import { signIn } from "@/auth";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <form
        action={async (formData) => {
          "use server";
          await signIn("credentials", formData);
        }}
        className="space-y-4 w-80"
      >
        <h1 className="text-2xl font-bold text-center">Login</h1>
        <input name="email" type="email" placeholder="Email" className="w-full border rounded px-3 py-2" />
        <input name="password" type="password" placeholder="Password" className="w-full border rounded px-3 py-2" />
        <button type="submit" className="w-full bg-blue-600 text-white rounded py-2">Login</button>
        <p className="text-xs text-gray-500 text-center">admin@test.com / user@test.com (any password)</p>
      </form>
    </main>
  );
}
