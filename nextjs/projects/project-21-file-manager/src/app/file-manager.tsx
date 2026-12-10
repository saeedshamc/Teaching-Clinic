"use client";

import { useState, useTransition } from "react";
import { files as initial, type FileItem } from "@/lib/files";
import { deleteFile } from "./actions";

function fmtSize(bytes: number) {
  if (bytes > 1048576) return `${(bytes / 1048576).toFixed(1)} MB`;
  return `${(bytes / 1024).toFixed(0)} KB`;
}

function icon(type: string) {
  if (type.startsWith("image")) return "🖼";
  if (type.includes("pdf")) return "📄";
  if (type.includes("csv") || type.includes("text")) return "📊";
  return "📁";
}

export default function FileManager() {
  const [list, setList] = useState<FileItem[]>(initial);
  const [pending, startTransition] = useTransition();

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    // در production: POST به /api/upload یا Server Action
    setList((p) => [{
      id: Date.now(),
      name: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
      uploadedAt: new Date().toISOString().slice(0, 10),
    }, ...p]);
    e.target.value = "";
  }

  function handleDelete(id: number) {
    const fd = new FormData();
    fd.set("id", String(id));
    startTransition(async () => {
      await deleteFile(fd);
      setList((p) => p.filter((f) => f.id !== id));
    });
  }

  return (
    <>
      <div className="upload">
        <p style={{ marginBottom: ".8rem", color: "#64748b" }}>فایل خود را اینجا رها کنید یا کلیک کنید</p>
        <label>
          📁 انتخاب فایل
          <input type="file" onChange={handleUpload} />
        </label>
      </div>
      {list.map((f) => (
        <div key={f.id} className="file">
          <span className="icon">{icon(f.type)}</span>
          <span className="name">{f.name}</span>
          <span className="size">{fmtSize(f.size)} • {f.uploadedAt}</span>
          <button onClick={() => handleDelete(f.id)} disabled={pending}>حذف</button>
        </div>
      ))}
    </>
  );
}
