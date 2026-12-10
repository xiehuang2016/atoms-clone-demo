import { useState } from 'react'
import { Download, Save } from 'lucide-react'
import Button from '../../../components/ui/button'
import type { BuilderStore } from '../../../stores/builder-store'
import type { Task } from '../../../types/api'
import type { AgentLogEntry, ProjectResult } from '../../../types/builder'
import GeneratedAppPreview from '../preview/generated-app-preview'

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

type RuntimeView = 'preview' | 'details'
type RuntimeLog = Pick<AgentLogEntry, 'id' | 'agentId' | 'stage' | 'message'>

type AgentLogsProps = {
  logs: RuntimeLog[]
  task: Task | null
}

function AgentLogs({ logs, task }: AgentLogsProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white/55">Agent logs</h3>
      {task ? (
        <p className="mt-2 text-xs text-white/40">
          Task {task.id} · {task.executions.length} execution record
          {task.executions.length === 1 ? '' : 's'}
        </p>
      ) : null}
      {logs.length === 0 ? (
        <p className="mt-3 text-sm text-text-muted">
          {task
            ? 'The task is queued. Waiting for the first execution record.'
            : 'Waiting for the first agent event.'}
        </p>
      ) : (
        <ol className="mt-3 space-y-3">
          {logs.map((log) => (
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
  )
}

type ResultDetailsProps = {
  result: ProjectResult
}

function ResultDetails({ result }: ResultDetailsProps) {
  return (
    <div className="rounded-input border border-white/10 bg-black/20 p-5">
      <h3 className="text-base font-medium text-text-primary">Build details</h3>
      {!result.app ? (
        <p className="mt-3 rounded-input border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm leading-6 text-amber-100">
          This is a legacy result without an interactive app specification. Re-run the project to generate a
          current preview.
        </p>
      ) : null}
      <p className="mt-3 text-sm leading-7 text-text-muted">{result.summary}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {result.sections.map((section) => (
          <div key={section.id} className="rounded-input border border-white/10 p-4">
            <h4 className="text-sm font-medium text-text-primary">{section.title}</h4>
            <p className="mt-2 text-sm leading-6 text-text-muted">{section.description}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {result.techStack.map((item) => (
          <span key={item} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

// Builder 执行面板：默认展示可操作预览，同时保留日志和构建说明。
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
  const [viewState, setViewState] = useState<{ projectId: string; view: RuntimeView }>({
    projectId: '',
    view: 'preview',
  })
  const runtimeView =
    project && viewState.projectId === project.id ? viewState.view : ('preview' as RuntimeView)
  const generatedApp = project?.result?.app

  const selectView = (view: RuntimeView) => {
    if (!project) return
    setViewState({ projectId: project.id, view })
  }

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

          {generatedApp && project.result ? (
            <div>
              <div
                role="tablist"
                aria-label="Generated result views"
                className="mb-4 inline-flex rounded-full border border-white/10 bg-black/20 p-1"
              >
                {(['preview', 'details'] as const).map((view) => (
                  <button
                    key={view}
                    type="button"
                    role="tab"
                    aria-selected={runtimeView === view}
                    aria-controls={`builder-${view}-panel`}
                    onClick={() => selectView(view)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      runtimeView === view ? 'bg-white text-[#232324]' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {view === 'preview' ? 'Preview' : 'Build details'}
                  </button>
                ))}
              </div>

              {runtimeView === 'preview' ? (
                <div id="builder-preview-panel" role="tabpanel" aria-label="Preview" className="space-y-3">
                  <p className="text-sm leading-6 text-text-muted">
                    Try the generated interface below. It runs from a local deterministic template in Mock
                    mode.
                  </p>
                  <GeneratedAppPreview app={generatedApp} projectId={project.id} />
                </div>
              ) : (
                <div
                  id="builder-details-panel"
                  role="tabpanel"
                  aria-label="Build details"
                  className="space-y-5"
                >
                  <AgentLogs logs={executionRecords} task={task} />
                  <ResultDetails result={project.result} />
                </div>
              )}
            </div>
          ) : (
            <>
              <AgentLogs logs={executionRecords} task={task} />
              {project.result ? <ResultDetails result={project.result} /> : null}
            </>
          )}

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
