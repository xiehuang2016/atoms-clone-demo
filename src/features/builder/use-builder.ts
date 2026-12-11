import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { agentsApi, demoApi, projectsApi, subscribeApiRuntime, tasksApi } from '../../services/api'
import { projectInputSchema } from '../../services/api/schemas'
import { useBuilderStore } from '../../stores/builder-store'
import type { Agent, ApiResponse, Task } from '../../types/api'
import type { AgentRunStage, Project, ProjectInput } from '../../types/builder'
import { downloadJson } from './download-json'
import { waitForApiRuntime } from './wait-for-api-runtime'

const emptyForm: ProjectInput = {
  name: '',
  prompt: '',
  projectType: 'web',
  buildMode: 'prototype',
  agents: [],
}

const pollingDelayMs = 600

function projectToInput(project: Project): ProjectInput {
  return {
    name: project.name,
    prompt: project.prompt,
    projectType: project.projectType,
    buildMode: project.buildMode,
    agents: project.agents,
  }
}

function upsertProject(projects: Project[], project: Project): Project[] {
  return [project, ...projects.filter((item) => item.id !== project.id)].sort((left, right) =>
    right.updatedAt.localeCompare(left.updatedAt),
  )
}

function getPrefilledForm(searchParams: URLSearchParams): ProjectInput {
  const projectType = searchParams.get('type') === 'app' ? 'app' : 'web'
  const buildMode = searchParams.get('mode') === 'production' ? 'production' : 'prototype'
  const agents = searchParams
    .get('agents')
    ?.split(',')
    .map((agent) => agent.trim())
    .filter(Boolean)

  return {
    name: searchParams.get('name') ?? '',
    prompt: searchParams.get('prompt') ?? '',
    projectType,
    buildMode,
    agents: agents?.length ? agents : [],
  }
}

function importedProjectStatus(project: Project, task: Task | null): AgentRunStage {
  if (task) return task.stage
  if (project.status === 'generated') return 'generated'
  if (project.status === 'failed') return 'failed'
  if (project.status === 'running') return 'running'
  return 'idle'
}

function responseError<TData>(response: ApiResponse<TData>): string {
  return response.code === 'SUCCESS' ? 'Project details could not be refreshed.' : response.message
}

// Builder 交互 Hook：表单只通过领域 API 创建项目、启动 Task 并轮询执行记录。
export function useBuilder() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const requestedProjectId = searchParams.get('project')
  const [agents, setAgents] = useState<Agent[]>([])
  const [agentsLoading, setAgentsLoading] = useState(true)
  const [agentsError, setAgentsError] = useState<string | null>(null)
  const [historyProjects, setHistoryProjects] = useState<Project[]>([])
  const [historyLoading, setHistoryLoading] = useState(true)
  const [historyError, setHistoryError] = useState<string | null>(null)
  const [importedProject, setImportedProject] = useState<Project | null>(null)
  const [importedTask, setImportedTask] = useState<Task | null>(null)
  const [projectLoading, setProjectLoading] = useState(Boolean(requestedProjectId))
  const [projectLoadError, setProjectLoadError] = useState<string | null>(null)
  const [runtimeRevision, setRuntimeRevision] = useState(0)
  const [hasOwnSession, setHasOwnSession] = useState(false)
  const [form, setForm] = useState<ProjectInput>(() => getPrefilledForm(searchParams))
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const [isExporting, setIsExporting] = useState(false)
  const pollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pollControllerRef = useRef<AbortController | null>(null)
  const pollSessionRef = useRef(0)
  const runtimeIdentityRef = useRef('')
  const store = useBuilderStore()

  const stopPolling = useCallback(() => {
    pollSessionRef.current += 1
    if (pollTimerRef.current) {
      clearTimeout(pollTimerRef.current)
      pollTimerRef.current = null
    }
    pollControllerRef.current?.abort()
    pollControllerRef.current = null
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    async function loadAgents() {
      setAgentsLoading(true)
      setAgentsError(null)
      await waitForApiRuntime(controller.signal)
      if (controller.signal.aborted) return
      const response = await agentsApi.list(controller.signal)
      if (controller.signal.aborted) return

      if (response.code === 'SUCCESS') {
        setAgents(response.data)
      } else {
        setAgentsError(response.message)
      }
      setAgentsLoading(false)
    }

    void loadAgents()
    return () => controller.abort()
  }, [runtimeRevision])

  useEffect(() => {
    const controller = new AbortController()

    async function loadHistoryProjects() {
      setHistoryLoading(true)
      setHistoryError(null)
      await waitForApiRuntime(controller.signal)
      if (controller.signal.aborted) return

      const response = await projectsApi.list(controller.signal)
      if (controller.signal.aborted) return

      if (response.code === 'SUCCESS') {
        setHistoryProjects(response.data)
      } else {
        setHistoryError(response.message)
      }
      setHistoryLoading(false)
    }

    void loadHistoryProjects()
    return () => controller.abort()
  }, [runtimeRevision])

  useEffect(() => {
    if (!requestedProjectId) {
      setProjectLoading(false)
      setProjectLoadError(null)
      setImportedProject(null)
      setImportedTask(null)
      return
    }

    const selectedProjectId = requestedProjectId
    const controller = new AbortController()
    setProjectLoading(true)
    setProjectLoadError(null)

    async function loadProject() {
      await waitForApiRuntime(controller.signal)
      if (controller.signal.aborted) return
      const projectResponse = await projectsApi.get(selectedProjectId, controller.signal)
      if (controller.signal.aborted) return

      if (projectResponse.code !== 'SUCCESS') {
        setProjectLoadError(projectResponse.message)
        setProjectLoading(false)
        return
      }

      setImportedProject(projectResponse.data)
      setHistoryProjects((current) => upsertProject(current, projectResponse.data))
      setForm(projectToInput(projectResponse.data))

      const taskResponse = await tasksApi.listByProject(projectResponse.data.id, controller.signal)
      if (controller.signal.aborted) return

      if (taskResponse.code === 'SUCCESS') {
        setImportedTask(taskResponse.data[0] ?? null)
      } else {
        setProjectLoadError(taskResponse.message)
      }
      setProjectLoading(false)
    }

    void loadProject()
    return () => controller.abort()
  }, [requestedProjectId, runtimeRevision])

  useEffect(() => {
    return subscribeApiRuntime((state) => {
      const identity = `${state.mode}:${state.baseUrl}:${state.error?.code ?? ''}`
      if (runtimeIdentityRef.current && runtimeIdentityRef.current !== identity) {
        const hadActiveSession = useBuilderStore.getState().isSubmitting
        stopPolling()
        if (hadActiveSession) {
          useBuilderStore.getState().reset()
          useBuilderStore.setState({ error: 'API mode changed. Submit the brief again.' })
          setHasOwnSession(false)
        }
        setRuntimeRevision((current) => current + 1)
      }
      runtimeIdentityRef.current = identity
    })
  }, [stopPolling])

  useEffect(() => stopPolling, [stopPolling])

  const setFormField = <TField extends keyof ProjectInput>(field: TField, value: ProjectInput[TField]) => {
    setForm((current) => ({ ...current, [field]: value }))
    setFieldErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const toggleAgent = (agentId: string) => {
    setForm((current) => ({
      ...current,
      agents: current.agents.includes(agentId)
        ? current.agents.filter((id) => id !== agentId)
        : [...current.agents, agentId],
    }))
  }

  const runTaskPolling = (taskId: string, projectId: string, session: number) => {
    const poll = async () => {
      if (pollSessionRef.current !== session) return

      const controller = new AbortController()
      pollControllerRef.current = controller
      const taskResponse = await tasksApi.get(taskId, controller.signal)
      if (pollSessionRef.current !== session || controller.signal.aborted) return

      if (taskResponse.code !== 'SUCCESS') {
        useBuilderStore.setState({
          status: 'failed',
          error: taskResponse.message,
          isSubmitting: false,
        })
        return
      }

      const task = taskResponse.data
      const projectResponse = await projectsApi.get(projectId, controller.signal)
      if (pollSessionRef.current !== session || controller.signal.aborted) return

      const terminal = task.status === 'generated' || task.status === 'failed'
      useBuilderStore.setState((state) => ({
        project: projectResponse.code === 'SUCCESS' ? projectResponse.data : state.project,
        task,
        status: task.status === 'failed' ? 'failed' : task.stage,
        progress: task.progress,
        error: projectResponse.code === 'SUCCESS' ? null : responseError(projectResponse),
        isSubmitting: !terminal,
      }))
      if (projectResponse.code === 'SUCCESS') {
        setHistoryProjects((current) => upsertProject(current, projectResponse.data))
      }

      if (!terminal) {
        pollTimerRef.current = setTimeout(() => {
          void poll()
        }, pollingDelayMs)
      }
    }

    void poll()
  }

  const submitProject = (): keyof ProjectInput | null => {
    const parsed = projectInputSchema.safeParse(form)

    if (!parsed.success) {
      const errors: Record<string, string> = {}
      let firstError: keyof ProjectInput | null = null
      for (const issue of parsed.error.issues) {
        const key = issue.path[0]
        if (typeof key === 'string' && !errors[key]) {
          errors[key] = issue.message
          firstError ??= key as keyof ProjectInput
        }
      }
      setFieldErrors(errors)
      useBuilderStore.setState({ status: 'failed', error: 'Please fix the highlighted fields.' })
      return firstError
    }

    const projectInput: ProjectInput = parsed.data
    const revisionProject = hasOwnSession ? useBuilderStore.getState().project : importedProject
    stopPolling()
    const session = pollSessionRef.current
    setHasOwnSession(true)
    setSavedAt(null)
    setFieldErrors({})
    useBuilderStore.setState({
      project: null,
      task: null,
      status: 'running',
      progress: 0,
      error: null,
      isSubmitting: true,
    })

    async function createAndRunTask() {
      const projectResponse = revisionProject
        ? await projectsApi.update(revisionProject.id, projectInput)
        : await projectsApi.create(projectInput)
      if (pollSessionRef.current !== session) return

      if (projectResponse.code !== 'SUCCESS') {
        useBuilderStore.setState({
          status: 'failed',
          error: projectResponse.message,
          isSubmitting: false,
        })
        return
      }

      const project = projectResponse.data
      setHistoryProjects((current) => upsertProject(current, project))
      useBuilderStore.setState({ project })

      const taskResponse = await tasksApi.create(project.id)
      if (pollSessionRef.current !== session) return

      if (taskResponse.code !== 'SUCCESS') {
        useBuilderStore.setState({
          status: 'failed',
          error: taskResponse.message,
          isSubmitting: false,
        })
        return
      }

      const task = taskResponse.data
      useBuilderStore.setState({
        task,
        status: task.status === 'failed' ? 'failed' : task.stage,
        progress: task.progress,
        error: null,
        isSubmitting: task.status !== 'generated' && task.status !== 'failed',
      })
      runTaskPolling(task.id, project.id, session)
    }

    void createAndRunTask()
    return null
  }

  const saveProject = () => {
    const current = hasOwnSession ? useBuilderStore.getState().project : importedProject
    const currentTask = hasOwnSession ? useBuilderStore.getState().task : importedTask
    if (!current) return
    const parsed = projectInputSchema.safeParse(form)
    if (!parsed.success) {
      const errors: Record<string, string> = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0]
        if (typeof key === 'string' && !errors[key]) {
          errors[key] = issue.message
        }
      }
      setFieldErrors(errors)
      useBuilderStore.setState({ error: 'Please fix the highlighted fields.' })
      return
    }

    void (async () => {
      const response = await projectsApi.update(current.id, parsed.data)
      if (response.code === 'SUCCESS') {
        setHasOwnSession(true)
        useBuilderStore.setState({
          project: response.data,
          task: currentTask,
          error: null,
        })
        setHistoryProjects((current) => upsertProject(current, response.data))
        setSavedAt(new Date().toLocaleTimeString())
      } else {
        useBuilderStore.setState({ error: response.message })
      }
    })()
  }

  const exportJson = () => {
    setIsExporting(true)
    void (async () => {
      const response = await demoApi.export()
      if (response.code === 'SUCCESS') {
        downloadJson('atoms-demo-export.json', response.data)
        useBuilderStore.setState({ error: null })
      } else {
        useBuilderStore.setState({ error: response.message })
      }
      setIsExporting(false)
    })()
  }

  const resetBuilder = () => {
    stopPolling()
    setForm(emptyForm)
    setFieldErrors({})
    setSavedAt(null)
    setHasOwnSession(false)
    setImportedProject(null)
    setImportedTask(null)
    useBuilderStore.getState().reset()
    navigate('/builder', { replace: true })
  }

  const project = hasOwnSession ? store.project : importedProject
  const task = hasOwnSession ? store.task : importedTask
  const status = hasOwnSession
    ? store.status
    : importedProject
      ? importedProjectStatus(importedProject, importedTask)
      : 'idle'
  const progress = hasOwnSession ? store.progress : (importedTask?.progress ?? 0)
  const runtimeError = requestedProjectId && !projectLoading && !project ? projectLoadError : null

  return {
    form,
    fieldErrors,
    savedAt,
    agents,
    agentsLoading,
    agentsError,
    historyProjects,
    historyLoading,
    historyError,
    isExporting,
    projectLoading,
    setFormField,
    toggleAgent,
    submitProject,
    saveProject,
    exportJson,
    resetBuilder,
    project,
    task,
    executions: task?.executions ?? [],
    status,
    progress,
    error: hasOwnSession ? store.error : (projectLoadError ?? runtimeError),
    isSubmitting: hasOwnSession ? store.isSubmitting : false,
  }
}
