"use client";

import { useState } from "react";

const categories = [
  { id: "all", label: "TODOS", count: 24 },
  { id: "mobile", label: "MÓVIL", count: 8 },
  { id: "backend", label: "BACKEND", count: 6 },
  { id: "frontend", label: "FRONTEND", count: 5 },
  { id: "architecture", label: "ARQUITECTURA", count: 5 },
];

export default function CategoryFilter() {
  const [active, setActive] = useState("all");

  return (
    <div className="flex items-center space-x-1 overflow-x-auto pb-2">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => setActive(cat.id)}
          className={`px-4 py-2 text-sm font-medium transition-all whitespace-nowrap ${
            active === cat.id
              ? "bg-terminal-accent/20 text-terminal-text border border-terminal-accent"
              : "bg-terminal-panel text-terminal-muted hover:text-terminal-text border border-terminal-border hover:border-terminal-muted"
          }`}
        >
          [{cat.label}:{cat.count}]
        </button>
      ))}
    </div>
  );
}
