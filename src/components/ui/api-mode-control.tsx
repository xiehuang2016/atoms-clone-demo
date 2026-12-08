import { useEffect, useState } from 'react'
import {
  createApiConfig,
  getApiRuntimeState,
  initializeApiRuntime,
  subscribeApiRuntime,
} from '../../services/api'
import { saveApiModePreference } from '../../services/api-mode-preference'
import { useBuilderStore } from '../../stores/builder-store'
import type { ApiMode, ApiRuntimeState } from '../../types/api'
import Button from './button'

function sourceLabel(state: ApiRuntimeState): string {
  if (state.error) return 'API unavailable'
  if (state.status === 'starting') return 'Connecting…'
  return state.source === 'mock' ? 'Mock API · Local demo data' : 'Real API · Remote backend'
}

// API 模式控制：显式切换 Mock/Real，并展示实际数据来源。
function ApiModeControl() {
  const [runtime, setRuntime] = useState<ApiRuntimeState>(() => getApiRuntimeState())
  const [mode, setMode] = useState<ApiMode>(runtime.mode)
  const [baseUrl, setBaseUrl] = useState(runtime.baseUrl)
  const [isSwitching, setIsSwitching] = useState(false)
  const [switchError, setSwitchError] = useState<string | null>(null)

  useEffect(() => subscribeApiRuntime(setRuntime), [])

  const applyMode = async () => {
    setIsSwitching(true)
    setSwitchError(null)
    const nextState = await initializeApiRuntime(createApiConfig(mode, baseUrl))

    if (nextState.error) {
      setSwitchError(nextState.error.message)
    } else {
      saveApiModePreference({ mode, baseUrl: baseUrl.trim() })
      useBuilderStore.getState().reset()
    }
    setIsSwitching(false)
  }

  return (
    <section
      className="rounded-card border border-white/10 bg-white/[0.03] p-5"
      aria-labelledby="api-mode-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="api-mode-title" className="text-sm font-medium text-text-primary">
            API source
          </h2>
          <p role="status" aria-live="polite" className="mt-1 text-xs text-white/50">
            {sourceLabel(runtime)}
          </p>
        </div>
        <span
          className={`size-2 rounded-full ${
            runtime.error ? 'bg-rose-300' : runtime.status === 'ready' ? 'bg-emerald-300' : 'bg-amber-300'
          }`}
          aria-hidden="true"
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2" aria-label="API mode">
        {(['mock', 'real'] as const).map((candidate) => (
          <button
            key={candidate}
            type="button"
            onClick={() => setMode(candidate)}
            aria-pressed={mode === candidate}
            className={`h-10 rounded-input border text-sm font-medium transition-colors ${
              mode === candidate
                ? 'border-brand-500 bg-brand-500/15 text-white'
                : 'border-white/10 bg-black/20 text-white/65 hover:border-white/20'
            }`}
          >
            {candidate === 'mock' ? 'Mock' : 'Real'}
          </button>
        ))}
      </div>

      <label htmlFor="api-base-url" className="mt-4 block text-xs font-medium text-white/60">
        Real API base URL
      </label>
      <input
        id="api-base-url"
        name="apiBaseUrl"
        type="url"
        inputMode="url"
        autoComplete="off"
        value={baseUrl}
        onChange={(event) => setBaseUrl(event.target.value)}
        placeholder="https://api.example.com…"
        disabled={mode === 'mock'}
        className="mt-2 h-10 w-full rounded-input border border-white/10 bg-black/20 px-3 text-sm text-text-primary placeholder:text-white/30 disabled:opacity-45"
      />

      {runtime.error || switchError ? (
        <p role="alert" className="mt-3 text-xs leading-5 text-rose-200">
          {switchError ?? runtime.error?.message}
        </p>
      ) : null}

      <Button className="mt-4 w-full" size="sm" onClick={() => void applyMode()} disabled={isSwitching}>
        {isSwitching ? 'Switching…' : 'Apply API mode'}
      </Button>
      <p className="mt-3 text-xs leading-5 text-white/35">
        Real mode requires a configured backend. It never falls back to Mock automatically.
      </p>
    </section>
  )
}

export default ApiModeControl
