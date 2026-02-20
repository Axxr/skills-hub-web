"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="markdown-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-3xl font-bold text-terminal-text mb-6 mt-8 first:mt-0 pb-3 border-b border-terminal-border">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-2xl font-semibold text-terminal-text mb-4 mt-8 pb-2 border-b border-terminal-border">
              <span className="text-terminal-muted">&gt;&gt;</span> {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-xl font-semibold text-terminal-text mb-3 mt-6">
              <span className="text-terminal-muted">•</span> {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="text-terminal-muted leading-relaxed mb-4">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="list-none space-y-2 mb-4 ml-4">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-inside space-y-2 mb-4 ml-4 text-terminal-muted">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="text-terminal-muted">
              <span className="text-terminal-muted/50 mr-2">→</span>
              {children}
            </li>
          ),
          code: ({ inline, className, children, ...props }: any) => {
            if (inline) {
              return (
                <code
                  className="bg-terminal-bg text-terminal-text px-1.5 py-0.5 rounded text-sm font-mono border border-terminal-border"
                  {...props}
                >
                  {children}
                </code>
              );
            }
            return (
              <div className="my-6 terminal-box overflow-hidden">
                <div className="bg-terminal-bg px-4 py-2 border-b border-terminal-border flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-terminal-border" />
                  <div className="w-3 h-3 rounded-full bg-terminal-border" />
                  <div className="w-3 h-3 rounded-full bg-terminal-border" />
                  <span className="text-xs text-terminal-muted ml-auto">
                    {className?.replace("language-", "") || "code"}
                  </span>
                </div>
                <pre className="p-4 overflow-x-auto text-sm">
                  <code
                    className={`font-mono text-terminal-muted ${className || ""}`}
                    {...props}
                  >
                    {children}
                  </code>
                </pre>
              </div>
            );
          },
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-terminal-border pl-4 my-4 text-terminal-muted italic">
              {children}
            </blockquote>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-terminal-cyan hover:text-terminal-text underline decoration-dotted transition-colors"
            >
              {children}
            </a>
          ),
          strong: ({ children }) => (
            <strong className="text-terminal-text font-semibold">
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em className="text-terminal-muted not-italic">{children}</em>
          ),
          hr: () => (
            <hr className="my-8 border-terminal-border" />
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto my-6">
              <table className="w-full border-collapse">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-terminal-bg border-b-2 border-terminal-border">
              {children}
            </thead>
          ),
          tbody: ({ children }) => (
            <tbody className="divide-y divide-terminal-border">
              {children}
            </tbody>
          ),
          tr: ({ children }) => (
            <tr className="hover:bg-terminal-bg transition-colors">
              {children}
            </tr>
          ),
          th: ({ children }) => (
            <th className="px-4 py-2 text-left text-sm font-semibold text-terminal-text">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-4 py-2 text-sm text-terminal-muted">
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
