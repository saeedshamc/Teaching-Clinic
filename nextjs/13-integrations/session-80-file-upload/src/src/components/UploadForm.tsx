"use client";

import { useState } from "react";
import { uploadFile } from "@/app/actions";

export function UploadForm() {
  const [result, setResult] = useState<{ url?: string; error?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const res = await uploadFile(formData);
    setResult(res);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="file" name="file" accept="image/*" className="block" />
        <button type="submit" className="bg-blue-600 text-white rounded px-4 py-2">Upload</button>
      </form>
      {result?.error && <p className="text-red-500">{result.error}</p>}
      {result?.url && (
        <div>
          <p className="text-green-500">Uploaded!</p>
          <img src={result.url} alt="Uploaded" className="mt-2 max-w-xs rounded" />
        </div>
      )}
    </div>
  );
}
