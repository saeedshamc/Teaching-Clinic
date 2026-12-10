import { UploadForm } from "@/components/UploadForm";

export default function Home() {
  return (
    <main className="min-h-screen p-8 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-8">File Upload</h1>
      <UploadForm />
    </main>
  );
}
