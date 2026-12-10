import { UserList } from "@/components/UserList";

export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gray-50 dark:bg-gray-900">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">TanStack Query</h1>
      <UserList />
    </main>
  );
}
