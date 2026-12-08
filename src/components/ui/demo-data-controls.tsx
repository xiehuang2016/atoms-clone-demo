import { Download, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { demoApi, getApiRuntimeState, subscribeApiRuntime } from '../../services/api'
import { useBuilderStore } from '../../stores/builder-store'
import type { ApiRuntimeState } from '../../types/api'
import { downloadJson } from '../../features/builder/download-json'
import Button from './button'

// Demo 数据控制：Reset 与完整 JSON Export 都通过 Demo API 完成。
function DemoDataControls() {
  const [runtime, setRuntime] = useState<ApiRuntimeState>(() => getApiRuntimeState())
  const [isWorking, setIsWorking] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => subscribeApiRuntime(setRuntime), [])

  const resetDemo = async () => {
    if (!window.confirm('Reset all local Demo projects, tasks and history?')) return
    setIsWorking(true)
    setMessage(null)
    const response = await demoApi.reset()

    if (response.code === 'SUCCESS') {
      useBuilderStore.getState().reset()
      setMessage('Demo data was reset.')
    } else {
      setMessage(response.message)
    }
    setIsWorking(false)
  }

  const exportDemo = async () => {
    setIsWorking(true)
    setMessage(null)
    const response = await demoApi.export()

    if (response.code === 'SUCCESS') {
      downloadJson('atoms-demo-export.json', response.data)
      setMessage('Demo data was exported.')
    } else {
      setMessage(response.message)
    }
    setIsWorking(false)
  }

  return (
    <section
      className="rounded-card border border-white/10 bg-white/[0.03] p-5"
      aria-labelledby="demo-data-title"
    >
      <h2 id="demo-data-title" className="text-sm font-medium text-text-primary">
        Demo data
      </h2>
      <p className="mt-1 text-xs leading-5 text-white/45">
        Local persistence only. No multi-user cloud database is involved.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => void resetDemo()}
          disabled={isWorking || runtime.source === 'real'}
        >
          <RotateCcw className="mr-2 size-4" aria-hidden="true" />
          Reset Demo
        </Button>
        <Button variant="secondary" size="sm" onClick={() => void exportDemo()} disabled={isWorking}>
          <Download className="mr-2 size-4" aria-hidden="true" />
          Export JSON
        </Button>
      </div>
      {message ? (
        <p role="status" aria-live="polite" className="mt-3 text-xs leading-5 text-white/55">
          {message}
        </p>
      ) : null}
    </section>
  )
}

export default DemoDataControls
