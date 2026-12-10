"use client";

import { useState, useEffect } from "react";

const KEY = "marketplace-role";

export function RoleSwitcher() {
  const [role, setRole] = useState<"buyer" | "seller">("buyer");

  useEffect(() => {
    try { setRole((localStorage.getItem(KEY) as "buyer" | "seller") ?? "buyer"); } catch {}
  }, []);

  function switchRole() {
    const next = role === "buyer" ? "seller" : "buyer";
    setRole(next);
    localStorage.setItem(KEY, next);
    window.location.reload();
  }

  return (
    <button className="role-btn" onClick={switchRole}>
      {role === "buyer" ? "🛍 خریدار" : "🏪 فروشنده"}
    </button>
  );
}
