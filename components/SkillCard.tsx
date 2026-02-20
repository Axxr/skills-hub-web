"use client";

import Link from "next/link";
import { ArrowRight, Star, Download } from "lucide-react";
import { motion } from "framer-motion";

interface SkillCardProps {
  skill: {
    id: string;
    name: string;
    description: string;
    category: string;
    tags: string[];
    version: string;
    downloads?: number;
    rating?: number;
  };
  index: number;
}

export default function SkillCard({ skill, index }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link href={`/skills/${skill.id}`}>
        <div className="terminal-box p-6 group hover:border-terminal-accent transition-all duration-300 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="text-xs text-terminal-muted mb-1 font-mono">
                [{skill.category}]
              </div>
              <h3 className="text-lg font-semibold text-terminal-text group-hover:text-terminal-accent transition-colors">
                {skill.name}
              </h3>
            </div>
            <ArrowRight className="w-5 h-5 text-terminal-muted group-hover:text-terminal-accent group-hover:translate-x-1 transition-all" />
          </div>

          {/* Description */}
          <p className="text-sm text-terminal-muted mb-4 flex-1 line-clamp-3">
            {skill.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {skill.tags.slice(0, 3).map((tag, i) => (
              <span
                key={i}
                className="text-xs px-2 py-1 bg-terminal-bg border border-terminal-border text-terminal-muted"
              >
                #{tag}
              </span>
            ))}
            {skill.tags.length > 3 && (
              <span className="text-xs text-terminal-muted">
                +{skill.tags.length - 3}
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between text-xs text-terminal-muted border-t border-terminal-border pt-4">
            <div className="flex items-center space-x-4">
              {skill.downloads !== undefined && (
                <div className="flex items-center space-x-1">
                  <Download className="w-3 h-3" />
                  <span>{skill.downloads}</span>
                </div>
              )}
              {skill.rating !== undefined && (
                <div className="flex items-center space-x-1">
                  <Star className="w-3 h-3 fill-terminal-muted text-terminal-muted" />
                  <span>{skill.rating}/5</span>
                </div>
              )}
            </div>
            <span className="text-terminal-text">v{skill.version}</span>
          </div>

          {/* Hover glow effect */}
          <div className="absolute inset-0 bg-terminal-accent opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none" />
        </div>
      </Link>
    </motion.div>
  );
}
