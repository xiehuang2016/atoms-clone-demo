import { ArrowUpRight, Download, Eye, Trash2 } from 'lucide-react'
import Button from '../../../components/ui/button'
import type { Project } from '../../../types/builder'

type ProjectHistoryListProps = {
  projects: Project[]
  exportError: string | null
  exportingProjectId: string | null
  deleteError: string | null
  deletingProjectId: string | null
  onExportProject: (project: Project) => Promise<void>
  onDeleteProject: (project: Project) => Promise<void>
  className?: string
}

// 历史项目列表：展示服务返回的数据，并把导出动作交还页面层。
function ProjectHistoryList({
  projects,
  exportError,
  exportingProjectId,
  deleteError,
  deletingProjectId,
  onExportProject,
  onDeleteProject,
  className = '',
}: ProjectHistoryListProps) {
  if (projects.length === 0) {
    return (
      <div className={`rounded-card border border-dashed border-white/15 p-10 text-center ${className}`}>
        <p className="text-base font-medium text-text-primary">No saved projects yet</p>
        <p className="mt-2 text-sm leading-7 text-text-muted">
          Create and save a project from the Builder workbench to see it here.
        </p>
      </div>
    )
  }

  return (
    <div className={className}>
      {exportError || deleteError ? (
        <p className="mb-4 rounded-input border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
          {exportError ?? deleteError}
        </p>
      ) : null}
      <ul className="space-y-4">
        {projects.map((project) => (
          <li
            key={project.id}
            className="rounded-card border border-white/10 bg-white/[0.03] p-6 transition-colors hover:bg-white/[0.06]"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-medium text-text-primary">{project.name}</h2>
                <p className="mt-2 line-clamp-2 text-sm leading-7 text-text-muted">{project.prompt}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70">
                  {project.status}
                </span>
                <Button
                  to={`/builder/history/${project.id}`}
                  variant="secondary"
                  size="sm"
                  ariaLabel={`View ${project.name} details`}
                >
                  <Eye className="mr-2 size-4" aria-hidden="true" />
                  View details
                </Button>
                <Button
                  to={`/builder?project=${project.id}`}
                  size="sm"
                  ariaLabel={`Open ${project.name} in builder`}
                >
                  <ArrowUpRight className="mr-2 size-4" aria-hidden="true" />
                  Open in builder
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => void onExportProject(project)}
                  disabled={Boolean(exportingProjectId)}
                >
                  <Download className="mr-2 size-4" aria-hidden="true" />
                  {exportingProjectId === project.id ? 'Exporting…' : 'Export JSON'}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-rose-200 hover:bg-rose-400/10"
                  onClick={() => void onDeleteProject(project)}
                  disabled={Boolean(deletingProjectId)}
                  ariaLabel={`Delete ${project.name}`}
                >
                  <Trash2 className="mr-2 size-4" aria-hidden="true" />
                  {deletingProjectId === project.id ? 'Deleting…' : 'Delete'}
                </Button>
              </div>
            </div>

            <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-white/50">Type</dt>
                <dd className="mt-1 text-sm text-white/80">{project.projectType}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-white/50">Mode</dt>
                <dd className="mt-1 text-sm text-white/80">{project.buildMode}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-white/50">Agents</dt>
                <dd className="mt-1 text-sm text-white/80">{project.agents.length}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-white/50">Updated</dt>
                <dd className="mt-1 text-sm text-white/80">{new Date(project.updatedAt).toLocaleString()}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ProjectHistoryList
