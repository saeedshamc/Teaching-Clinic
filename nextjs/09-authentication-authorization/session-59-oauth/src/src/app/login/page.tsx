import { signIn } from "@/auth";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold">Login</h1>
        <form
          action={async () => {
            "use server";
            await signIn("github");
          }}
        >
          <button type="submit" className="px-6 py-3 bg-gray-800 text-white rounded-lg">
            Login with GitHub
          </button>
        </form>
      </div>
    </main>
  );
}
