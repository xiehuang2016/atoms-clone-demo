import { create } from 'zustand'
import type { Task } from '../types/api'
import type { AgentRunStage, Project } from '../types/builder'

export type BuilderStore = {
  project: Project | null
  task: Task | null
  status: AgentRunStage
  progress: number
  error: string | null
  isSubmitting: boolean
  setProject: (project: Project) => void
  setTask: (task: Task | null) => void
  setStatus: (status: AgentRunStage) => void
  setProgress: (progress: number) => void
  setError: (error: string | null) => void
  setSubmitting: (isSubmitting: boolean) => void
  reset: () => void
}

// Builder 全局状态：供表单、执行面板和历史页面共享。
export const useBuilderStore = create<BuilderStore>((set) => ({
  project: null,
  task: null,
  status: 'idle',
  progress: 0,
  error: null,
  isSubmitting: false,
  setProject: (project) => set({ project }),
  setTask: (task) => set({ task }),
  setStatus: (status) => set({ status }),
  setProgress: (progress) => set({ progress }),
  setError: (error) => set({ error }),
  setSubmitting: (isSubmitting) => set({ isSubmitting }),
  reset: () =>
    set({ project: null, task: null, status: 'idle', progress: 0, error: null, isSubmitting: false }),
}))
