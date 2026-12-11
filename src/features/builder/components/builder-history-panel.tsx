import { ArrowUpRight, History } from 'lucide-react'
import Button from '../../../components/ui/button'
import type { Project } from '../../../types/builder'

type BuilderHistoryPanelProps = {
  projects: Project[]
  isLoading: boolean
  error: string | null
  currentProjectId?: string
}

function formatUpdatedAt(value: string): string {
  return new Date(value).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Builder 历史摘要：展示最近项目，并把完整列表和项目详情留在 History 路由中。
function BuilderHistoryPanel({ projects, isLoading, error, currentProjectId }: BuilderHistoryPanelProps) {
  const recentProjects = projects.slice(0, 4)

  return (
    <section
      aria-labelledby="builder-history-title"
      className="mt-6 rounded-card border border-white/10 bg-white/[0.03] p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <History className="size-5 text-brand-400" aria-hidden="true" />
            <h2 id="builder-history-title" className="text-lg font-medium text-text-primary">
              Recent project history
            </h2>
          </div>
          <p className="mt-2 text-sm leading-6 text-text-muted">
            Continue from a saved project or open the full history list.
          </p>
        </div>
        <Button to="/builder/history" variant="secondary" size="sm">
          View all history
          <ArrowUpRight className="ml-2 size-4" aria-hidden="true" />
        </Button>
      </div>

      {isLoading ? (
        <p
          role="status"
          className="mt-6 rounded-input border border-dashed border-white/15 p-6 text-sm text-text-muted"
        >
          Loading recent projects…
        </p>
      ) : error ? (
        <p
          role="alert"
          className="mt-6 rounded-input border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200"
        >
          {error}
        </p>
      ) : recentProjects.length === 0 ? (
        <div className="mt-6 rounded-input border border-dashed border-white/15 p-6 text-center">
          <p className="text-sm font-medium text-text-primary">No project history yet</p>
          <p className="mt-2 text-sm text-text-muted">
            Submit your first brief above. It will appear here while the task runs.
          </p>
        </div>
      ) : (
        <ol className="mt-5 divide-y divide-white/8 rounded-input border border-white/10 bg-black/15">
          {recentProjects.map((project) => (
            <li
              key={project.id}
              className="grid gap-4 px-4 py-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate text-sm font-medium text-text-primary">{project.name}</h3>
                  <span className="rounded-full bg-white/8 px-2 py-0.5 text-[11px] font-medium text-white/60">
                    {project.status}
                  </span>
                  {project.id === currentProjectId ? (
                    <span className="rounded-full bg-brand-500/15 px-2 py-0.5 text-[11px] font-medium text-brand-200">
                      Current
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 line-clamp-1 text-xs leading-5 text-text-muted">{project.prompt}</p>
                <p className="mt-2 text-[11px] text-white/40">
                  {project.projectType.toUpperCase()} · Updated {formatUpdatedAt(project.updatedAt)}
                </p>
              </div>
              <Button
                to={`/builder/history/${project.id}`}
                variant="secondary"
                size="sm"
                ariaLabel={`View details for ${project.name}`}
              >
                View details
                <ArrowUpRight className="ml-2 size-4" aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

export default BuilderHistoryPanel
