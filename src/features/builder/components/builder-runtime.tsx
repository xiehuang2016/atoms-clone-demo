import { Download, Save } from 'lucide-react'
import Button from '../../../components/ui/button'
import type { BuilderStore } from '../../../stores/builder-store'
import type { Task } from '../../../types/api'

type BuilderRuntimeProps = {
  project: BuilderStore['project']
  task: Task | null
  status: BuilderStore['status']
  progress: BuilderStore['progress']
  error: BuilderStore['error']
  savedAt: string | null
  isLoadingProject: boolean
  isExporting: boolean
  onSaveProject: () => void
  onExportJson: () => void
}

// Builder 执行面板：展示进度、日志和模拟生成结果。
function BuilderRuntime({
  project,
  task,
  status,
  progress,
  error,
  savedAt,
  isLoadingProject,
  isExporting,
  onSaveProject,
  onExportJson,
}: BuilderRuntimeProps) {
  const executionRecords = task?.executions.length ? task.executions : (project?.logs ?? [])

  return (
    <section className="rounded-card border border-white/10 bg-white/[0.03] p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-lg font-medium text-text-primary">Execution</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={onSaveProject}
            disabled={!project || status !== 'generated'}
          >
            <Save className="mr-2 size-4" aria-hidden="true" />
            Save project
          </Button>
          <Button variant="secondary" size="sm" onClick={onExportJson} disabled={!project || isExporting}>
            <Download className="mr-2 size-4" aria-hidden="true" />
            {isExporting ? 'Exporting…' : 'Export JSON'}
          </Button>
        </div>
      </div>

      {isLoadingProject ? (
        <div className="mt-6 rounded-input border border-dashed border-white/15 p-8 text-center text-sm text-text-muted">
          Loading project data…
        </div>
      ) : !project ? (
        <div className="mt-6 rounded-input border border-dashed border-white/15 p-8 text-center text-sm text-text-muted">
          Submit a brief to start the mock agent workflow.
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          <div>
            <div className="flex items-center justify-between text-sm text-white/70">
              <span>Status: {status}</span>
              <span>{progress}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-brand-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                aria-label="Agent execution progress"
              />
            </div>
          </div>

          {error ? (
            <p role="alert" aria-live="polite" className="text-sm text-rose-300">
              {error}
            </p>
          ) : null}

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white/50">Agent logs</h3>
            {task ? (
              <p className="mt-2 text-xs text-white/40">
                Task {task.id} · {task.executions.length} execution record
                {task.executions.length === 1 ? '' : 's'}
              </p>
            ) : null}
            {executionRecords.length === 0 ? (
              <p className="mt-3 text-sm text-text-muted">
                {task
                  ? 'The task is queued. Waiting for the first execution record.'
                  : 'Waiting for the first agent event.'}
              </p>
            ) : (
              <ol className="mt-3 space-y-3">
                {executionRecords.map((log) => (
                  <li
                    key={log.id}
                    className="rounded-input border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/80"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/70">
                        {log.agentId}
                      </span>
                      <span className="text-xs text-white/50">{log.stage}</span>
                    </div>
                    <p className="mt-2 leading-6">{log.message}</p>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {project.result ? (
            <div className="rounded-input border border-white/10 bg-black/20 p-5">
              <h3 className="text-base font-medium text-text-primary">Generated result</h3>
              <p className="mt-3 text-sm leading-7 text-text-muted">{project.result.summary}</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {project.result.sections.map((section) => (
                  <div key={section.id} className="rounded-input border border-white/10 p-4">
                    <h4 className="text-sm font-medium text-text-primary">{section.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-text-muted">{section.description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.result.techStack.map((item) => (
                  <span key={item} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {savedAt ? (
            <p role="status" aria-live="polite" className="text-sm text-emerald-300">
              Project saved at {savedAt}.
            </p>
          ) : null}
        </div>
      )}
    </section>
  )
}

export default BuilderRuntime
