"use client";

import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-glow opacity-5" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-terminal-bg/50 to-terminal-bg" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* ASCII Art Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-8 inline-block"
          >
            <pre className="text-terminal-accent text-xs sm:text-sm leading-tight">
{`
 ███████╗██╗  ██╗██╗██╗     ██╗     ███████╗
 ██╔════╝██║ ██╔╝██║██║     ██║     ██╔════╝
 ███████╗█████╔╝ ██║██║     ██║     ███████╗
 ╚════██║██╔═██╗ ██║██║     ██║     ╚════██║
 ███████║██║  ██╗██║███████╗███████╗███████║
 ╚══════╝╚═╝  ╚═╝╚═╝╚══════╝╚══════╝╚══════╝
           _   _   _   _  
          / \\ / \\ / \\ / \\
         ( H | U | B | . )
          \\_/ \\_/ \\_/ \\_/
`}
            </pre>
          </motion.div>

          {/* Tagline */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-3xl sm:text-5xl font-bold mb-6"
          >
            <span className="text-terminal-text">Repositorio Interno de</span>{" "}
            <span className="text-gradient-green">AI Skills</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-lg text-terminal-muted max-w-2xl mx-auto mb-8"
          >
            Instala skills de desarrollo en cualquier plataforma de IA.{" "}
            <span className="text-terminal-accent">Claude</span>,{" "}
            <span className="text-terminal-cyan">Cursor</span>,{" "}
            <span className="text-terminal-warning">OpenAI</span> y más.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="btn-primary group">
              <Terminal className="inline w-4 h-4 mr-2 group-hover:animate-pulse" />
              Explorar Skills
            </button>
            <button className="btn-ghost">
              Ver Documentación →
            </button>
          </motion.div>

          {/* CLI Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="mt-12 max-w-2xl mx-auto"
          >
            <div className="code-block text-left">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-xs text-terminal-muted ml-auto">
                  terminal
                </span>
              </div>
              <div className="space-y-1 text-sm">
                <div>
                  <span className="text-terminal-muted">$</span>{" "}
                  <span className="text-terminal-text">
                    skills install android-kmp-banking
                  </span>
                </div>
                <div className="text-terminal-accent">
                  ✓ Plataforma detectada: cursor
                </div>
                <div className="text-terminal-accent">
                  ✓ Instalando skill v2.1.0
                </div>
                <div className="text-terminal-accent">
                  ✓ Listo! Skill disponible en .cursorrules
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
