import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import ApiModeIndicator from '../../components/ui/api-mode-indicator'
import Button from '../../components/ui/button'
import Container from '../../components/ui/container'
import Reveal from '../../components/ui/reveal'
import { historyApi, projectsApi, tasksApi } from '../../services/api'
import type { ProjectHistoryEntry, Task } from '../../types/api'
import type { Project } from '../../types/builder'
import GeneratedAppPreview from './preview/generated-app-preview'
import { waitForApiRuntime } from './wait-for-api-runtime'

type DetailState = 'loading' | 'ready' | 'not-found' | 'error'

function formatDate(value: string): string {
  return new Date(value).toLocaleString()
}

// 历史项目详情：通过 Project、Task 和 History API 汇总持久化数据。
function ProjectDetailPage() {
  const { projectId } = useParams()
  const [project, setProject] = useState<Project | null>(null)
  const [tasks, setTasks] = useState<Task[]>([])
  const [history, setHistory] = useState<ProjectHistoryEntry[]>([])
  const [state, setState] = useState<DetailState>(() => (projectId ? 'loading' : 'not-found'))
  const [error, setError] = useState<string | null>(null)
  const [relatedError, setRelatedError] = useState<string | null>(null)

  useEffect(() => {
    if (!projectId) {
      return
    }

    const selectedProjectId = projectId
    const controller = new AbortController()

    async function loadProject() {
      setState('loading')
      setError(null)
      setRelatedError(null)
      await waitForApiRuntime(controller.signal)
      if (controller.signal.aborted) return
      const projectResponse = await projectsApi.get(selectedProjectId, controller.signal)
      if (controller.signal.aborted) return

      if (projectResponse.code !== 'SUCCESS') {
        setError(projectResponse.message)
        setState(projectResponse.code === 'NOT_FOUND' ? 'not-found' : 'error')
        return
      }

      setProject(projectResponse.data)
      setState('ready')

      const [taskResponse, historyResponse] = await Promise.all([
        tasksApi.listByProject(selectedProjectId, controller.signal),
        historyApi.listByProject(selectedProjectId, controller.signal),
      ])
      if (controller.signal.aborted) return

      if (taskResponse.code === 'SUCCESS') {
        setTasks(taskResponse.data)
      }
      if (historyResponse.code === 'SUCCESS') {
        setHistory(historyResponse.data)
      }

      const relatedFailure =
        taskResponse.code !== 'SUCCESS'
          ? taskResponse.message
          : historyResponse.code !== 'SUCCESS'
            ? historyResponse.message
            : null
      setRelatedError(relatedFailure)
    }

    void loadProject()
    return () => controller.abort()
  }, [projectId])

  if (state === 'loading') {
    return (
      <div className="py-16 md:py-24">
        <Container>
          <div className="rounded-card border border-white/10 bg-white/[0.03] p-10 text-center">
            <p role="status" className="text-sm text-text-muted">
              Loading project details…
            </p>
          </div>
        </Container>
      </div>
    )
  }

  if (state === 'not-found' || state === 'error' || !project) {
    return (
      <div className="py-16 md:py-24">
        <Container>
          <div className="rounded-card border border-dashed border-white/15 p-10 text-center">
            <h1 className="text-2xl font-medium text-text-primary">
              {state === 'not-found' ? 'Project not found' : 'Project could not be loaded'}
            </h1>
            <p
              role={state === 'error' ? 'alert' : undefined}
              className="mx-auto mt-3 max-w-xl text-sm leading-7 text-text-muted"
            >
              {error ?? 'This project is not available from the current API data source.'}
            </p>
            <Button to="/builder/history" variant="secondary" className="mt-6">
              Back to project history
            </Button>
          </div>
        </Container>
      </div>
    )
  }

  const executionRecords = tasks
    .flatMap((task) => task.executions)
    .sort((left, right) => left.createdAt.localeCompare(right.createdAt))

  return (
    <div className="py-16 md:py-24">
      <Container>
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-sm text-white/45">Saved project</p>
            <h1 className="mt-3 text-3xl font-medium leading-tight text-text-primary md:text-4xl">
              {project.name}
            </h1>
            <p className="mt-4 text-base leading-7 text-text-muted">{project.prompt}</p>
            <ApiModeIndicator className="mt-4" />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to="/builder/history" variant="secondary">
              Back to history
            </Button>
            <Button to={`/builder?project=${project.id}`}>Open in builder</Button>
          </div>
        </div>

        {relatedError ? (
          <p
            role="alert"
            className="mt-6 rounded-input border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200"
          >
            {relatedError}
          </p>
        ) : null}

        <Reveal className="mt-10">
          <dl className="grid gap-4 rounded-card border border-white/10 bg-white/[0.03] p-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs font-medium text-white/45">Status</dt>
              <dd className="mt-2 text-sm text-white/85">{project.status}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-white/45">Project type</dt>
              <dd className="mt-2 text-sm text-white/85">{project.projectType}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-white/45">Build mode</dt>
              <dd className="mt-2 text-sm text-white/85">{project.buildMode}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-white/45">Last updated</dt>
              <dd className="mt-2 text-sm text-white/85">{formatDate(project.updatedAt)}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.05} className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <section className="rounded-card border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-lg font-medium text-text-primary">Agent log</h2>
            {executionRecords.length ? (
              <ol className="mt-5 space-y-3">
                {executionRecords.map((execution) => (
                  <li
                    key={execution.id}
                    className="rounded-input border border-white/10 bg-black/20 px-4 py-3"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-white/45">
                      <span className="rounded-full bg-white/8 px-2 py-0.5">{execution.agentId}</span>
                      <span>{execution.stage}</span>
                      <span>{execution.progress}%</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-white/75">{execution.message}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-5 text-sm text-text-muted">This project has no task execution records.</p>
            )}
          </section>

          <section className="rounded-card border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-lg font-medium text-text-primary">Generated result</h2>
            {project.result ? (
              <>
                {project.result.app ? (
                  <div className="mt-5">
                    <p className="mb-3 text-sm leading-6 text-text-muted">
                      Local deterministic preview. Saved projects keep the same interactive template.
                    </p>
                    <GeneratedAppPreview app={project.result.app} projectId={project.id} />
                  </div>
                ) : (
                  <p className="mt-4 rounded-input border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm leading-6 text-amber-100">
                    This legacy result predates interactive previews. Re-run the project to generate one.
                  </p>
                )}
                <p className="mt-4 text-sm leading-7 text-text-muted">{project.result.summary}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {project.result.sections.map((section) => (
                    <article key={section.id} className="rounded-input border border-white/10 p-4">
                      <h3 className="text-sm font-medium text-text-primary">{section.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-text-muted">{section.description}</p>
                    </article>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.result.techStack.map((item) => (
                    <span key={item} className="rounded-full bg-white/8 px-3 py-1 text-xs text-white/65">
                      {item}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <p className="mt-5 text-sm text-text-muted">
                This project has not reached the generated state.
              </p>
            )}
          </section>
        </Reveal>

        <Reveal delay={0.1} className="mt-6 rounded-card border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-lg font-medium text-text-primary">Project history</h2>
          {history.length ? (
            <ol className="mt-5 space-y-4">
              {history.map((entry) => (
                <li key={entry.id} className="border-l border-white/15 pl-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-white/45">
                    <span className="font-medium text-white/65">{entry.action.replaceAll('_', ' ')}</span>
                    <span>{formatDate(entry.createdAt)}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-white/75">{entry.message}</p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-5 text-sm text-text-muted">No project history is available.</p>
          )}
        </Reveal>
      </Container>
    </div>
  )
}

export default ProjectDetailPage
