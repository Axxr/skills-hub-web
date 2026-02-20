"use client";

import { Copy, Check } from "lucide-react";
import { useState } from "react";

const SKILLS_REPO =
  process.env.NEXT_PUBLIC_SKILLS_REPO || "Axxr/skills-hub";

interface InstallCommandProps {
  readonly skillId: string;
}

export default function InstallCommand({ skillId }: InstallCommandProps) {
  const [copied, setCopied] = useState(false);
  const command = `npx @fabio/skills-cli add https://github.com/${SKILLS_REPO} --skill ${skillId}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="terminal-box p-4 group">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="text-xs text-terminal-muted mb-2">INSTALAR</div>
          <code className="text-terminal-accent font-mono text-sm">
            <span className="text-terminal-muted">$</span> {command}
          </code>
        </div>
        <button
          onClick={handleCopy}
          className="ml-4 p-2 hover:bg-terminal-accent hover:text-terminal-bg transition-all"
          title="Copiar al portapapeles"
        >
          {copied ? (
            <Check className="w-4 h-4 text-terminal-accent" />
          ) : (
            <Copy className="w-4 h-4 text-terminal-muted group-hover:text-terminal-accent" />
          )}
        </button>
      </div>
    </div>
  );
}
