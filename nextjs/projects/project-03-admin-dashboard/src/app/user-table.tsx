"use client";

import { useState, useMemo } from "react";
import type { User } from "@/lib/data";

export default function UserTable({ users }: { users: User[] }) {
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "joined">("name");

  const filtered = useMemo(() => {
    let list = users.filter((u) => {
      const matchQ = u.name.includes(query) || u.email.includes(query);
      const matchR = !roleFilter || u.role === roleFilter;
      return matchQ && matchR;
    });
    list = [...list].sort((a, b) => a[sortBy].localeCompare(b[sortBy], "fa"));
    return list;
  }, [users, query, roleFilter, sortBy]);

  const roleLabels: Record<string, string> = { admin: "مدیر", editor: "ویرایشگر", user: "کاربر" };

  return (
    <>
      <div style={{ display: "flex", gap: ".8rem", marginBottom: "1rem", flexWrap: "wrap" }}>
        <input
          placeholder="جستجو در نام یا ایمیل..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ flex: 1, minWidth: 200, padding: ".6rem .9rem", border: "1px solid #cbd5e1", borderRadius: 8 }}
        />
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} style={{ padding: ".6rem .9rem", border: "1px solid #cbd5e1", borderRadius: 8 }}>
          <option value="">همه نقش‌ها</option>
          <option value="admin">مدیر</option>
          <option value="editor">ویرایشگر</option>
          <option value="user">کاربر</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as "name" | "joined")} style={{ padding: ".6rem .9rem", border: "1px solid #cbd5e1", borderRadius: 8 }}>
          <option value="name">مرتب‌سازی: نام</option>
          <option value="joined">مرتب‌سازی: تاریخ عضویت</option>
        </select>
      </div>
      <p style={{ color: "#64748b", fontSize: ".85rem", marginBottom: ".8rem" }}>{filtered.length} کاربر</p>
      <table>
        <thead>
          <tr><th>نام</th><th>ایمیل</th><th>نقش</th><th>وضعیت</th><th>آخرین فعالیت</th></tr>
        </thead>
        <tbody>
          {filtered.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{roleLabels[u.role]}</td>
              <td><span className={`badge ${u.status}`}>{u.status === "active" ? "فعال" : "غیرفعال"}</span></td>
              <td>{u.lastActive}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
