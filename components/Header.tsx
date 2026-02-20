"use client";

import Link from "next/link";
import { Terminal, Search, Github } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="border-b border-terminal-border bg-terminal-bg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <Terminal className="w-6 h-6 text-terminal-accent group-hover:text-terminal-text transition-colors" />
            <span className="text-xl font-bold tracking-tight">
              <span className="text-terminal-accent">skills</span>
              <span className="text-terminal-text">_hub</span>
              <span className="animate-cursor-blink text-terminal-muted">▊</span>
            </span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <div
              className={`relative transition-all duration-300 ${
                searchFocused ? "ring-1 ring-terminal-accent" : ""
              }`}
            >
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-terminal-muted" />
              <input
                type="text"
                placeholder="$ buscar skills..."
                className="w-full bg-terminal-panel border border-terminal-border pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-terminal-accent transition-colors"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center space-x-6">
            <Link
              href="/skills"
              className="text-sm text-terminal-muted hover:text-terminal-text transition-colors"
            >
              [explorar]
            </Link>
            <Link
              href="/docs"
              className="text-sm text-terminal-muted hover:text-terminal-text transition-colors"
            >
              [documentación]
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-terminal-muted hover:text-terminal-text transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
          </nav>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-terminal-border to-transparent opacity-30" />
    </header>
  );
}
