import Header from "@/components/Header";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Star,
  ExternalLink,
  User,
} from "lucide-react";
import InstallCommand from "@/components/InstallCommand";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import {
  fetchManifest,
  fetchSkillReadme,
  getPlatformList,
  FALLBACK_SKILLS,
  FALLBACK_SKILL_DETAIL,
  FALLBACK_README,
  SKILLS_REPO_URL,
} from "@/lib/github";

export async function generateStaticParams() {
  const manifest = await fetchManifest();
  const skills = manifest?.skills ?? FALLBACK_SKILLS;
  return skills.map((skill) => ({ id: skill.id }));
}

export default async function SkillDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;

  const manifest = await fetchManifest();
  const skills = manifest?.skills ?? FALLBACK_SKILLS;
  const skillMeta = skills.find((s) => s.id === id) ?? FALLBACK_SKILL_DETAIL;

  const readme = (await fetchSkillReadme(id)) ?? FALLBACK_README;

  const platforms = getPlatformList(skillMeta.platforms);

  return (
    <main className="min-h-screen">
      <Header />

      {/* Breadcrumb & Back */}
      <div className="border-b border-terminal-border bg-terminal-panel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-terminal-muted hover:text-terminal-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver a skills
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-sm text-terminal-muted mb-2">
                    [{skillMeta.category}]{skillMeta.subcategory ? ` / [${skillMeta.subcategory}]` : ""}
                  </div>
                  <h1 className="text-3xl font-bold text-terminal-text mb-2">
                    {skillMeta.name}
                  </h1>
                  <p className="text-terminal-muted">{skillMeta.description}</p>
                </div>
                {skillMeta.rating && (
                  <div className="flex items-center space-x-2 shrink-0 ml-4">
                    <Star className="w-5 h-5 fill-terminal-accent text-terminal-accent" />
                    <span className="text-terminal-accent font-bold">
                      {skillMeta.rating}
                    </span>
                  </div>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {skillMeta.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 bg-terminal-bg border border-terminal-border text-terminal-muted"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Install Command */}
              <InstallCommand skillId={skillMeta.id} />
            </div>

            {/* README Content */}
            <div className="terminal-box p-8">
              <MarkdownRenderer content={readme} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-6">
              {/* Info Card */}
              <div className="terminal-box p-6">
                <h3 className="text-sm font-semibold text-terminal-muted mb-4 uppercase tracking-wide">
                  [INFORMACIÓN]
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-terminal-muted">Versión</span>
                    <span className="text-terminal-text font-mono">
                      v{skillMeta.version}
                    </span>
                  </div>
                  {skillMeta.downloads !== undefined && (
                    <div className="flex items-center justify-between">
                      <span className="text-terminal-muted">Descargas</span>
                      <span className="text-terminal-text">{skillMeta.downloads}</span>
                    </div>
                  )}
                  {skillMeta.license && (
                    <div className="flex items-center justify-between">
                      <span className="text-terminal-muted">Licencia</span>
                      <span className="text-terminal-text">{skillMeta.license}</span>
                    </div>
                  )}
                  {skillMeta.lastUpdated && (
                    <div className="flex items-center justify-between">
                      <span className="text-terminal-muted">Actualizado</span>
                      <span className="text-terminal-text">{skillMeta.lastUpdated}</span>
                    </div>
                  )}
                </div>

                {skillMeta.author && (
                  <div className="mt-6 pt-6 border-t border-terminal-border">
                    <div className="flex items-center space-x-2 text-sm">
                      <User className="w-4 h-4 text-terminal-muted" />
                      <span className="text-terminal-muted">por</span>
                      <span className="text-terminal-text">{skillMeta.author}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Platforms */}
              {platforms.length > 0 && (
                <div className="terminal-box p-6">
                  <h3 className="text-sm font-semibold text-terminal-muted mb-4 uppercase tracking-wide">
                    [PLATAFORMAS]
                  </h3>
                  <div className="space-y-2">
                    {platforms.map((platform) => (
                      <div
                        key={platform}
                        className="flex items-center justify-between text-sm py-2 px-3 bg-terminal-bg border border-terminal-border"
                      >
                        <span className="text-terminal-text capitalize">
                          {platform}
                        </span>
                        <span className="text-terminal-accent text-xs">enabled</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dependencies */}
              {skillMeta.dependencies && skillMeta.dependencies.length > 0 && (
                <div className="terminal-box p-6">
                  <h3 className="text-sm font-semibold text-terminal-muted mb-4 uppercase tracking-wide">
                    [DEPENDENCIAS]
                  </h3>
                  <div className="space-y-2">
                    {skillMeta.dependencies.map((dep, i) => (
                      <div
                        key={i}
                        className="text-xs font-mono text-terminal-muted hover:text-terminal-text transition-colors cursor-pointer"
                      >
                        {dep}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-3">
                <a
                  href={`${SKILLS_REPO_URL}/archive/refs/heads/main.zip`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full btn-primary flex items-center justify-center"
                >
                  <Download className="inline w-4 h-4 mr-2" />
                  Descargar ZIP
                </a>
                <a
                  href={`${SKILLS_REPO_URL}/tree/main/skills/${id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full btn-ghost flex items-center justify-center"
                >
                  <ExternalLink className="inline w-4 h-4 mr-2" />
                  Ver en GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
