import Button from '../../../components/ui/button'
import type { Agent } from '../../../types/api'
import type { ProjectInput } from '../../../types/builder'

type BuilderFormProps = {
  form: ProjectInput
  agents: Agent[]
  agentsLoading: boolean
  agentsError: string | null
  fieldErrors: Record<string, string>
  isRevision: boolean
  isSubmitting: boolean
  onFormField: <TField extends keyof ProjectInput>(field: TField, value: ProjectInput[TField]) => void
  onToggleAgent: (agentId: string) => void
  onSubmit: () => keyof ProjectInput | null
}

// Builder 表单：项目基础信息与 Agent 选择。
function BuilderForm({
  form,
  agents,
  agentsLoading,
  agentsError,
  fieldErrors,
  isRevision,
  isSubmitting,
  onFormField,
  onToggleAgent,
  onSubmit,
}: BuilderFormProps) {
  const firstAgent = agents.find((agent) => agent.role !== 'Coordination') ?? agents[0]
  const fieldFocusTargets: Partial<Record<keyof ProjectInput, string>> = {
    name: 'project-name',
    prompt: 'project-prompt',
    agents: firstAgent ? `agent-${firstAgent.id}` : '',
  }
  const agentsDescriptionIds = [
    fieldErrors.agents ? 'project-agents-error' : '',
    agentsError ? 'project-agents-load-error' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <form
      className="rounded-card border border-white/10 bg-white/[0.03] p-6"
      onSubmit={(event) => {
        event.preventDefault()
        const firstError = onSubmit()
        if (firstError) {
          window.requestAnimationFrame(() => {
            document.getElementById(fieldFocusTargets[firstError] ?? '')?.focus()
          })
        }
      }}
    >
      <h2 className="text-lg font-medium text-text-primary">Create project</h2>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="project-name" className="block text-sm font-medium text-white/80">
            Project name
          </label>
          <input
            id="project-name"
            name="projectName"
            type="text"
            autoComplete="off"
            value={form.name}
            onChange={(event) => onFormField('name', event.target.value)}
            className="mt-2 h-11 w-full rounded-input border border-white/10 bg-black/20 px-4 text-sm text-text-primary placeholder:text-white/40 focus:border-brand-500"
            placeholder="For example: Coffee subscription landing page…"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'project-name-error' : undefined}
          />
          {fieldErrors.name ? (
            <p id="project-name-error" role="alert" className="mt-2 text-sm text-rose-300">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="project-prompt" className="block text-sm font-medium text-white/80">
            Prompt
          </label>
          <textarea
            id="project-prompt"
            name="projectPrompt"
            rows={5}
            autoComplete="off"
            value={form.prompt}
            onChange={(event) => onFormField('prompt', event.target.value)}
            className="mt-2 w-full rounded-input border border-white/10 bg-black/20 px-4 py-3 text-sm leading-7 text-text-primary placeholder:text-white/40 focus:border-brand-500"
            placeholder="Describe the audience, the product value and the main action you want users to take…"
            aria-invalid={Boolean(fieldErrors.prompt)}
            aria-describedby={fieldErrors.prompt ? 'project-prompt-error' : undefined}
          />
          {fieldErrors.prompt ? (
            <p id="project-prompt-error" role="alert" className="mt-2 text-sm text-rose-300">
              {fieldErrors.prompt}
            </p>
          ) : null}
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-white/80">Project type</legend>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {(['web', 'app'] as const).map((type) => (
              <button
                key={type}
                type="button"
                className={`h-11 rounded-input border px-4 text-sm font-medium transition-colors ${
                  form.projectType === type
                    ? 'border-brand-500 bg-brand-500/15 text-white'
                    : 'border-white/10 bg-black/20 text-white/70 hover:border-white/20'
                }`}
                onClick={() => onFormField('projectType', type)}
                aria-pressed={form.projectType === type}
              >
                {type === 'web' ? 'Web' : 'App'}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-medium text-white/80">Build mode</legend>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {(['prototype', 'production'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                className={`h-11 rounded-input border px-4 text-sm font-medium transition-colors ${
                  form.buildMode === mode
                    ? 'border-brand-500 bg-brand-500/15 text-white'
                    : 'border-white/10 bg-black/20 text-white/70 hover:border-white/20'
                }`}
                onClick={() => onFormField('buildMode', mode)}
                aria-pressed={form.buildMode === mode}
              >
                {mode === 'prototype' ? 'Prototype' : 'Production'}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset aria-describedby={agentsDescriptionIds || undefined} aria-busy={agentsLoading}>
          <legend className="text-sm font-medium text-white/80">Agents</legend>
          {agentsLoading ? (
            <p className="mt-3 text-sm text-text-muted" role="status">
              Loading agents…
            </p>
          ) : null}
          {!agentsLoading && !agentsError && agents.length === 0 ? (
            <p className="mt-3 text-sm text-text-muted">No agents are available.</p>
          ) : null}
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {agents.map((agent) => {
              const isSelected = form.agents.includes(agent.id)
              return (
                <label
                  key={agent.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-input border px-4 py-3 text-sm transition-colors ${
                    isSelected
                      ? 'border-brand-500 bg-brand-500/15 text-white'
                      : 'border-white/10 bg-black/20 text-white/70 hover:border-white/20'
                  }`}
                >
                  <input
                    id={`agent-${agent.id}`}
                    name="agents"
                    type="checkbox"
                    value={agent.id}
                    className="size-4 accent-[color:var(--color-brand-500)]"
                    checked={isSelected}
                    onChange={() => onToggleAgent(agent.id)}
                  />
                  {agent.name}
                </label>
              )
            })}
          </div>
          {fieldErrors.agents ? (
            <p id="project-agents-error" role="alert" className="mt-2 text-sm text-rose-300">
              {fieldErrors.agents}
            </p>
          ) : null}
          {agentsError ? (
            <p id="project-agents-load-error" role="alert" className="mt-2 text-sm text-rose-300">
              {agentsError}
            </p>
          ) : null}
        </fieldset>
      </div>

      <Button
        type="submit"
        className="mt-7 w-full"
        disabled={isSubmitting || agentsLoading || Boolean(agentsError)}
      >
        {isSubmitting ? 'Running…' : isRevision ? 'Generate revision' : 'Submit task'}
      </Button>
    </form>
  )
}

export default BuilderForm
