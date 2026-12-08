import { getApiRuntimeState, subscribeApiRuntime } from '../../services/api/runtime'

// 页面开始取数前等待运行时稳定，避免 Mock Worker 尚未接管请求时误报网络错误。
export function waitForApiRuntime(signal?: AbortSignal): Promise<void> {
  const current = getApiRuntimeState()
  if (current.status === 'idle' || current.status === 'ready' || current.status === 'error') {
    return Promise.resolve()
  }

  return new Promise((resolve) => {
    const unsubscribe = subscribeApiRuntime((state) => {
      if (state.status !== 'starting') {
        unsubscribe()
        resolve()
      }
    })

    signal?.addEventListener(
      'abort',
      () => {
        unsubscribe()
        resolve()
      },
      { once: true },
    )
  })
}
