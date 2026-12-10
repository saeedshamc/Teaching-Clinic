export interface FileItem {
  id: string;
  name: string;
  type: "file" | "folder";
  size?: number; // bytes
  parentId: string | null;
  mimeType?: string;
  modified: string;
}

export const initialFiles: FileItem[] = [
  { id: "f1", name: "اسناد", type: "folder", parentId: null, modified: "2025-03-01" },
  { id: "f2", name: "تصاویر", type: "folder", parentId: null, modified: "2025-03-02" },
  { id: "f3", name: "پروژه‌ها", type: "folder", parentId: null, modified: "2025-03-03" },
  { id: "f4", name: "resume.pdf", type: "file", parentId: "f1", size: 245000, mimeType: "application/pdf", modified: "2025-03-01" },
  { id: "f5", name: "notes.txt", type: "file", parentId: "f1", size: 1200, mimeType: "text/plain", modified: "2025-03-02" },
  { id: "f6", name: "photo1.jpg", type: "file", parentId: "f2", size: 3500000, mimeType: "image/jpeg", modified: "2025-03-01" },
  { id: "f7", name: "photo2.png", type: "file", parentId: "f2", size: 4200000, mimeType: "image/png", modified: "2025-03-03" },
  { id: "f8", name: "web-app", type: "folder", parentId: "f3", modified: "2025-03-04" },
  { id: "f9", name: "package.json", type: "file", parentId: "f8", size: 800, mimeType: "application/json", modified: "2025-03-04" },
  { id: "f10", name: "README.md", type: "file", parentId: "f8", size: 1500, mimeType: "text/markdown", modified: "2025-03-05" },
];

export function formatSize(bytes?: number): string {
  if (!bytes) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function fileIcon(item: FileItem): string {
  if (item.type === "folder") return "📁";
  const ext = item.name.split(".").pop()?.toLowerCase() ?? "";
  const icons: Record<string, string> = {
    pdf: "📕", jpg: "🖼", jpeg: "🖼", png: "🖼", gif: "🖼",
    mp4: "🎬", mp3: "🎵", zip: "🗜", json: "📋", md: "📝", txt: "📝",
  };
  return icons[ext] ?? "📄";
}
