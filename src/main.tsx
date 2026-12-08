import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './app/App'
import { initializeApiRuntime } from './services/api/runtime'
import { getInitialApiConfig } from './services/api-mode-preference'
import './styles/globals.css'

// 先同步进入 starting 状态并挂载页面；取数 Hook 会等待 MSW 或 Real Runtime 稳定。
void initializeApiRuntime(getInitialApiConfig())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
