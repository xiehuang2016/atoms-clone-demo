import { useEffect } from 'react'
import { useLocation } from 'react-router'
import AppFooter from '../components/ui/app-footer'
import AppHeader from '../components/ui/app-header'
import AppRoutes from './router'

// 应用壳：负责全局 Header/Footer、路由挂载和滚动恢复。
function App() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    // 路由已渲染后再定位锚点，确保从其他页面跳转时目标元素存在。
    const frameId = window.requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' })
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [pathname, hash])

  return (
    <div className="flex min-h-dvh flex-col bg-base">
      <a
        href="#main-content"
        onClick={() => {
          window.requestAnimationFrame(() => document.getElementById('main-content')?.focus())
        }}
        className="sr-only fixed left-4 top-4 z-[100] rounded-full bg-brand-500 px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Skip to content
      </a>
      <AppHeader key={`${pathname}${hash}`} />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-500"
      >
        <AppRoutes />
      </main>
      <AppFooter />
    </div>
  )
}

export default App
