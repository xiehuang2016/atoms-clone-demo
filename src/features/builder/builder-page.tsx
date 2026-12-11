import ApiModeControl from '../../components/ui/api-mode-control'
import DemoDataControls from '../../components/ui/demo-data-controls'
import BuilderForm from './components/builder-form'
import BuilderHistoryPanel from './components/builder-history-panel'
import BuilderRuntime from './components/builder-runtime'
import { useBuilder } from './use-builder'

// AI Builder 工作台：表单负责输入，运行面板负责模拟执行状态。
function BuilderPage() {
  const builder = useBuilder()

  return (
    <div className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1306px] px-4 md:px-16">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-medium leading-tight text-text-primary md:text-4xl">
              AI Application Builder workbench
            </h1>
            <p className="mt-4 text-base leading-7 text-text-muted md:text-lg md:leading-8">
              This is a local demo. Projects and agent tasks run through the domain API layer with a
              deterministic mock task lifecycle.
            </p>
          </div>
          <div className="grid gap-3">
            <ApiModeControl />
            <DemoDataControls />
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
          <BuilderForm
            form={builder.form}
            agents={builder.agents}
            agentsLoading={builder.agentsLoading}
            agentsError={builder.agentsError}
            fieldErrors={builder.fieldErrors}
            isRevision={Boolean(builder.project)}
            isSubmitting={builder.isSubmitting}
            onFormField={builder.setFormField}
            onToggleAgent={builder.toggleAgent}
            onSubmit={builder.submitProject}
          />
          <BuilderRuntime
            project={builder.project}
            task={builder.task}
            status={builder.status}
            progress={builder.progress}
            error={builder.error}
            savedAt={builder.savedAt}
            isLoadingProject={builder.projectLoading}
            isExporting={builder.isExporting}
            onSaveProject={builder.saveProject}
            onExportJson={builder.exportJson}
          />
        </div>

        <BuilderHistoryPanel
          projects={builder.historyProjects}
          isLoading={builder.historyLoading}
          error={builder.historyError}
          currentProjectId={builder.project?.id}
        />
      </div>
    </div>
  )
}

export default BuilderPage
