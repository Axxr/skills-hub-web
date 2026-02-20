import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryFilter from "@/components/CategoryFilter";
import SkillCard from "@/components/SkillCard";
import { fetchManifest, FALLBACK_SKILLS, SKILLS_REPO_URL } from "@/lib/github";

export default async function Home() {
  const manifest = await fetchManifest();
  const skills = manifest?.skills ?? FALLBACK_SKILLS;
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />

      {/* Skills Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Section Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-terminal-text mb-2">
                <span className="text-terminal-muted">&gt;</span> Skills Disponibles
              </h2>
              <p className="text-sm text-terminal-muted">
                Explora e instala skills de desarrollo para tus proyectos
              </p>
            </div>
            <div className="hidden sm:block text-sm text-terminal-muted">
              Total: <span className="text-terminal-text">{skills.length}</span> skills
            </div>
          </div>

          {/* Filters */}
          <CategoryFilter />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} index={index} />
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <button className="btn-ghost">
            Cargar más skills <span className="ml-2">↓</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-terminal-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-terminal-muted">
            <div className="mb-4 md:mb-0">
              <span className="text-terminal-text">skills_hub</span> © 2025 | Built with{" "}
              <span className="text-terminal-muted">❤</span> by Fabio
            </div>
            <div className="flex space-x-6">
              <a href={`${SKILLS_REPO_URL}#readme`} target="_blank" rel="noopener noreferrer" className="hover:text-terminal-text transition-colors">
                [documentación]
              </a>
              <a href={SKILLS_REPO_URL} target="_blank" rel="noopener noreferrer" className="hover:text-terminal-text transition-colors">
                [github]
              </a>
              <a href={`${SKILLS_REPO_URL.replace('skills-hub', 'skills-hub-cli')}`} target="_blank" rel="noopener noreferrer" className="hover:text-terminal-text transition-colors">
                [cli]
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
