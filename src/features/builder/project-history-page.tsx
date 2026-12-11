import { useEffect, useState } from 'react'
import ApiModeIndicator from '../../components/ui/api-mode-indicator'
import Button from '../../components/ui/button'
import Container from '../../components/ui/container'
import Reveal from '../../components/ui/reveal'
import { demoApi, projectsApi } from '../../services/api'
import type { Project } from '../../types/builder'
import { downloadJson } from './download-json'
import ProjectHistoryList from './components/project-history-list'
import { removeExpensePreviewState } from './preview/expense-persistence'
import { removeTodoPreviewState } from './preview/todo-persistence'
import { waitForApiRuntime } from './wait-for-api-runtime'

// 历史项目页：通过 Project API 读取列表，并通过 Demo API 导出已经持久化的数据。
function ProjectHistoryPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [exportError, setExportError] = useState<string | null>(null)
  const [exportingProjectId, setExportingProjectId] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProjects() {
      await waitForApiRuntime(controller.signal)
      if (controller.signal.aborted) return
      const response = await projectsApi.list(controller.signal)
      if (controller.signal.aborted) return

      if (response.code === 'SUCCESS') {
        setProjects(response.data)
      } else {
        setLoadError(response.message)
      }
      setIsLoading(false)
    }

    void loadProjects()
    return () => controller.abort()
  }, [])

  const exportProject = async (project: Project) => {
    setExportError(null)
    setExportingProjectId(project.id)
    const response = await demoApi.export()

    if (response.code !== 'SUCCESS') {
      setExportError(response.message)
      setExportingProjectId(null)
      return
    }

    const exportedProject = response.data.projects.find((item) => item.id === project.id)
    if (!exportedProject) {
      setExportError('The exported demo data does not contain this project.')
    } else {
      downloadJson(`${project.id}.json`, exportedProject)
    }
    setExportingProjectId(null)
  }

  const deleteProject = async (project: Project) => {
    if (!window.confirm(`Delete "${project.name}" and all related tasks and history?`)) return

    setDeleteError(null)
    setDeletingProjectId(project.id)
    const response = await projectsApi.remove(project.id)

    if (response.code === 'SUCCESS') {
      removeTodoPreviewState(project.id)
      removeExpensePreviewState(project.id)
      setProjects((current) => current.filter((item) => item.id !== project.id))
    } else {
      setDeleteError(response.message)
    }
    setDeletingProjectId(null)
  }

  return (
    <div className="py-16 md:py-24">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-medium leading-tight text-text-primary md:text-4xl">
              Project history
            </h1>
            <p className="mt-4 text-base leading-7 text-text-muted md:text-lg md:leading-8">
              Saved projects are loaded from the current API data source.
            </p>
            <ApiModeIndicator className="mt-4" />
          </div>
          <Button to="/builder" variant="secondary">
            Start building
          </Button>
        </div>

        <Reveal className="mt-10">
          {isLoading ? (
            <div className="rounded-card border border-white/10 bg-white/[0.03] p-10 text-center">
              <p role="status" className="text-sm text-text-muted">
                Loading project history…
              </p>
            </div>
          ) : loadError ? (
            <div className="rounded-card border border-rose-400/30 bg-rose-400/10 p-10 text-center">
              <p role="alert" className="text-sm text-rose-200">
                {loadError}
              </p>
            </div>
          ) : (
            <ProjectHistoryList
              projects={projects}
              exportError={exportError}
              exportingProjectId={exportingProjectId}
              deleteError={deleteError}
              deletingProjectId={deletingProjectId}
              onExportProject={exportProject}
              onDeleteProject={deleteProject}
            />
          )}
        </Reveal>
      </Container>
    </div>
  )
}

export default ProjectHistoryPage
