import { Card } from "@/components/Card";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Tailwind Demo
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Card 1" description="Utility-first CSS" />
        <Card title="Card 2" description="Dark mode ready" />
        <Card title="Card 3" description="Responsive grid" />
      </div>
    </main>
  );
}
