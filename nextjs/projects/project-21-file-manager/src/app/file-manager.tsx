"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { initialFiles, fileIcon, formatSize, type FileItem } from "@/lib/files";

const KEY = "file-manager-v2";
const STORAGE_LIMIT = 100 * 1024 * 1024; // 100MB

export default function FileManager() {
  const [files, setFiles] = useState<FileItem[]>(initialFiles);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [preview, setPreview] = useState<FileItem | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try { setFiles(JSON.parse(localStorage.getItem(KEY) ?? JSON.stringify(initialFiles))); } catch {}
  }, []);
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(files)); }, [files]);

  // Breadcrumb
  const path = useMemo(() => {
    const result: FileItem[] = [];
    let id = currentId;
    while (id) {
      const item = files.find((f) => f.id === id);
      if (!item) break;
      result.unshift(item);
      id = item.parentId;
    }
    return result;
  }, [currentId, files]);

  const contents = useMemo(() => {
    const parent = currentId === null ? null : currentId;
    return files.filter((f) => f.parentId === parent);
  }, [files, currentId]);

  const searchResults = useMemo(() => {
    if (!search) return null;
    return files.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));
  }, [files, search]);

  const totalSize = files.filter((f) => f.type === "file").reduce((s, f) => s + (f.size ?? 0), 0);
  const storagePct = Math.min((totalSize / STORAGE_LIMIT) * 100, 100);

  function createFolder() {
    const name = prompt("نام پوشه:");
    if (!name) return;
    setFiles((p) => [...p, {
      id: "f" + Date.now(), name, type: "folder", parentId: currentId, modified: new Date().toISOString().slice(0, 10),
    }]);
  }

  function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const fileList = e.target.files;
    if (!fileList) return;
    const newFiles: FileItem[] = Array.from(fileList).map((file) => ({
      id: "f" + Date.now() + Math.random().toString(36).slice(2, 6),
      name: file.name,
      type: "file",
      parentId: currentId,
      size: file.size,
      mimeType: file.type,
      modified: new Date().toISOString().slice(0, 10),
    }));
    setFiles((p) => [...p, ...newFiles]);
    e.target.value = "";
  }

  function deleteItem(id: string) {
    // حذف بازگشتی: فایل + همهٔ فرزندان
    const toDelete = new Set<string>();
    function collect(fid: string) {
      toDelete.add(fid);
      files.filter((f) => f.parentId === fid).forEach((c) => collect(c.id));
    }
    collect(id);
    setFiles((p) => p.filter((f) => !toDelete.has(f.id)));
    if (currentId && toDelete.has(currentId)) setCurrentId(null);
  }

  const displayItems = searchResults ?? contents;
  const sorted = [...displayItems].sort((a, b) => {
    if (a.type !== b.type) return a.type === "folder" ? -1 : 1;
    return a.name.localeCompare(b.name, "fa");
  });

  return (
    <>
      <div className="storage">
        <div className="storage-info">
          <span>فضای مصرفی: {formatSize(totalSize)}</span>
          <span>{(storagePct).toFixed(1)}٪ از {formatSize(STORAGE_LIMIT)}</span>
        </div>
        <div className="storage-bar"><div style={{ width: `${storagePct}%` }} /></div>
      </div>

      <div className="toolbar">
        <div className="breadcrumb">
          <button onClick={() => setCurrentId(null)}>🏠</button>
          {path.map((p) => (
            <span key={p.id}>
              <span className="sep">/</span>
              <button onClick={() => setCurrentId(p.id)}>{p.name}</button>
            </span>
          ))}
        </div>
        <div className="toolbar-right">
          <input placeholder="جستجو..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <button onClick={() => setView(view === "grid" ? "list" : "grid")}>{view === "grid" ? "☰" : "⊞"}</button>
          <button onClick={() => fileInputRef.current?.click()}>⬆ آپلود</button>
          <button onClick={createFolder}>📁+ پوشه</button>
          <input ref={fileInputRef} type="file" multiple hidden onChange={upload} />
        </div>
      </div>

      {sorted.length === 0 ? (
        <p className="empty">پوشه خالی است.</p>
      ) : view === "grid" ? (
        <div className="grid">
          {sorted.map((item) => (
            <div
              key={item.id}
              className={`file-card ${selected === item.id ? "selected" : ""}`}
              onClick={() => setSelected(item.id === selected ? null : item.id)}
              onDoubleClick={() => item.type === "folder" ? setCurrentId(item.id) : setPreview(item)}
            >
              <span className="icon">{fileIcon(item)}</span>
              <span className="name">{item.name}</span>
              <span className="size">{item.type === "folder" ? "" : formatSize(item.size)}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="list">
          <div className="list-head"><span>نام</span><span>حجم</span><span>تاریخ</span><span></span></div>
          {sorted.map((item) => (
            <div key={item.id} className="list-row" onDoubleClick={() => item.type === "folder" ? setCurrentId(item.id) : setPreview(item)}>
              <span>{fileIcon(item)} {item.name}</span>
              <span>{item.type === "folder" ? "—" : formatSize(item.size)}</span>
              <span>{item.modified}</span>
              <button className="del" onClick={(e) => { e.stopPropagation(); deleteItem(item.id); }}>🗑</button>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div className="actions-bar">
          {files.find((f) => f.id === selected)?.type === "folder" ? (
            <button onClick={() => setCurrentId(selected)}>📂 باز کردن</button>
          ) : (
            <button onClick={() => setPreview(files.find((f) => f.id === selected)!)}>👁 پیش‌نمایش</button>
          )}
          <button onClick={() => deleteItem(selected)}>🗑 حذف</button>
          <button onClick={() => setSelected(null)}>✕</button>
        </div>
      )}

      {preview && (
        <div className="preview-modal" onClick={() => setPreview(null)}>
          <div className="preview-content" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setPreview(null)}>✕</button>
            <h3>{preview.name}</h3>
            {preview.mimeType?.startsWith("image/") ? (
              <img src={`https://picsum.photos/600/400?random=${preview.id.charCodeAt(1)}`} alt={preview.name} />
            ) : (
              <div className="file-info">
                <p>📄 {fileIcon(preview)} {preview.name}</p>
                <p>حجم: {formatSize(preview.size)}</p>
                <p>نوع: {preview.mimeType ?? "نامشخص"}</p>
                <p>تاریخ: {preview.modified}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
