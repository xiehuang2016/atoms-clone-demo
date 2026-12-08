const activeRequests = new Set<AbortController>()

export function registerApiRequest(controller: AbortController): () => void {
  activeRequests.add(controller)

  return () => {
    activeRequests.delete(controller)
  }
}

// 模式切换时统一中止在途请求，防止旧环境响应写回新状态。
export function abortPendingApiRequests(): void {
  for (const controller of activeRequests) {
    controller.abort()
  }
  activeRequests.clear()
}
