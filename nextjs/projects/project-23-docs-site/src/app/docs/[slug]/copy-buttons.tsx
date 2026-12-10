"use client";

import { useEffect } from "react";

export function CopyButtons() {
  useEffect(() => {
    document.querySelectorAll(".code-block").forEach((block) => {
      if (block.querySelector(".copy-btn")) return;
      const btn = document.createElement("button");
      btn.className = "copy-btn";
      btn.textContent = "📋 کپی";
      btn.onclick = () => {
        const code = block.querySelector("code")?.textContent ?? "";
        navigator.clipboard.writeText(code);
        btn.textContent = "✓ کپی شد";
        setTimeout(() => (btn.textContent = "📋 کپی"), 1500);
      };
      block.appendChild(btn);
    });
  }, []);

  return null;
}
