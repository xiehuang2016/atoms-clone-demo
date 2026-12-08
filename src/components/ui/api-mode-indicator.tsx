import { useEffect, useState } from 'react'
import { getApiRuntimeState, subscribeApiRuntime } from '../../services/api/runtime'
import type { ApiRuntimeState } from '../../types/api'

const initialState = getApiRuntimeState()

function modeLabel(state: ApiRuntimeState): string {
  if (state.status === 'starting') return 'Connecting to API'
  if (state.error) return 'API unavailable'
  return state.source === 'mock' ? 'Mock API · Local demo data' : 'Real API · Remote data'
}

// API 模式提示：向用户明确当前数据来源，并暴露初始化或配置错误。
function ApiModeIndicator({ className = '' }: { className?: string }) {
  const [state, setState] = useState<ApiRuntimeState>(initialState)

  useEffect(() => subscribeApiRuntime(setState), [])

  return (
    <div className={`flex flex-wrap items-center gap-2 text-xs text-white/55 ${className}`}>
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 ${
          state.error ? 'border-rose-400/30 bg-rose-400/10 text-rose-200' : 'border-white/10 bg-white/[0.04]'
        }`}
        aria-live="polite"
      >
        <span
          className={`size-1.5 rounded-full ${
            state.error ? 'bg-rose-300' : state.status === 'ready' ? 'bg-emerald-300' : 'bg-amber-300'
          }`}
          aria-hidden="true"
        />
        {modeLabel(state)}
      </span>
      {state.error ? <span>{state.error.message}</span> : null}
    </div>
  )
}

export default ApiModeIndicator
