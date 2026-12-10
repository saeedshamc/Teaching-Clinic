"use client";

import { useState } from "react";
import { sendWelcomeEmail } from "@/app/actions";

export function EmailForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const res = await sendWelcomeEmail(email, name);
    setStatus(res.success ? "success" : "error");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="w-full border rounded px-3 py-2" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full border rounded px-3 py-2" />
      <button type="submit" disabled={status === "loading"} className="bg-blue-600 text-white rounded px-4 py-2">
        {status === "loading" ? "Sending..." : "Send Welcome Email"}
      </button>
      {status === "success" && <p className="text-green-500">Email sent!</p>}
      {status === "error" && <p className="text-red-500">Failed to send.</p>}
    </form>
  );
}
