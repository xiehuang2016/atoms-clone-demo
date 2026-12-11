import type { GeneratedAppSpec } from '../../../types/builder'
import ExpenseReportPreview from './expense-report-preview'
import Game2048Preview from './game-2048-preview'
import GenericPreview from './generic-preview'
import TodoPreview from './todo-preview'

type GeneratedAppPreviewProps = {
  app: GeneratedAppSpec
  projectId: string
}

// 生成应用预览入口：调用方只传规格与项目标识，内部选择对应模板运行时。
function GeneratedAppPreview({ app, projectId }: GeneratedAppPreviewProps) {
  const content =
    app.kind === 'todo' ? (
      <TodoPreview key={projectId} app={app} projectId={projectId} />
    ) : app.kind === 'expense-report' ? (
      <ExpenseReportPreview key={projectId} app={app} projectId={projectId} />
    ) : app.kind === 'game-2048' ? (
      <Game2048Preview key={projectId} app={app} projectId={projectId} />
    ) : (
      <GenericPreview key={projectId} app={app} />
    )

  return (
    <section
      aria-label={`${app.title} interactive preview`}
      data-testid="generated-app-preview"
      className="overflow-hidden rounded-[24px] border border-black/10 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.24)] sm:p-6"
      style={{
        backgroundColor: app.theme.background,
        color: app.theme.text,
      }}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <span
          className="rounded-full px-3 py-1 text-[11px] font-semibold"
          style={{ backgroundColor: `${app.theme.accent}1a`, color: app.theme.accent }}
        >
          Local template preview
        </span>
        <span className="text-[11px] opacity-55">
          Deterministic Mock generation · {Math.round(app.confidence * 100)}% prompt match
        </span>
      </div>
      {content}
    </section>
  )
}

export default GeneratedAppPreview
