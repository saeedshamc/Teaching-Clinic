"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function Card({ title, description }: { title: string; description: string }) {
  const [active, setActive] = useState(false);
  return (
    <div
      onClick={() => setActive(!active)}
      className={cn(
        "p-6 rounded-xl border cursor-pointer transition",
        active
          ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
          : "border-gray-200 bg-white dark:bg-gray-800 dark:border-gray-700"
      )}
    >
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h2>
      <p className="text-gray-600 dark:text-gray-300 mt-2">{description}</p>
    </div>
  );
}
