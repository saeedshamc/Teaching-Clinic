import FileManager from "./file-manager";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main className="container">
      <h1>📁 مدیریت فایل</h1>
      <FileManager />
    </main>
  );
}
