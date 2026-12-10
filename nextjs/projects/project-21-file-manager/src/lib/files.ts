export interface FileItem {
  id: number;
  name: string;
  size: number;
  type: string;
  uploadedAt: string;
}

export const files: FileItem[] = [
  { id: 1, name: "report.pdf", size: 2450000, type: "application/pdf", uploadedAt: "2025-01-10" },
  { id: 2, name: "photo.jpg", size: 1820000, type: "image/jpeg", uploadedAt: "2025-01-12" },
  { id: 3, name: "data.csv", size: 45000, type: "text/csv", uploadedAt: "2025-01-15" },
];
