import { ThemeProvider } from "@/contexts/ThemeContext";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Context Demo</h1>
        <ThemeToggle />
      </div>
      <p className="text-gray-600 dark:text-gray-300">
        از Context برای مدیریت تم استفاده می‌شود.
      </p>
    </main>
  );
}
