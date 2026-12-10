import { SignupForm } from "@/components/SignupForm";

export default function Home() {
  return (
    <main className="min-h-screen p-8 flex items-center justify-center">
      <div className="w-96">
        <h1 className="text-2xl font-bold mb-6">Sign Up</h1>
        <SignupForm />
      </div>
    </main>
  );
}
