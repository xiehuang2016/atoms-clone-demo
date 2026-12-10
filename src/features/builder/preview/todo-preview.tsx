import { useState } from 'react'
import { Check, Plus, Trash2 } from 'lucide-react'
import type { GeneratedAppSpec } from '../../../types/builder'
import { loadTodoPreviewState, saveTodoPreviewState, type TodoPreviewTask } from './todo-persistence'

type TodoFilter = 'all' | 'active' | 'completed'

type TodoPreviewProps = {
  app: GeneratedAppSpec
  projectId: string
}

function createTaskId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `task-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

// Todo 模板：任务交互和浏览器持久化都封装在预览内部。
function TodoPreview({ app, projectId }: TodoPreviewProps) {
  const [initialState] = useState(() => loadTodoPreviewState(projectId))
  const [tasks, setTasks] = useState<TodoPreviewTask[]>(initialState.tasks)
  const [filter, setFilter] = useState<TodoFilter>('all')
  const [draft, setDraft] = useState('')
  const [storageNotice, setStorageNotice] = useState<string | null>(
    initialState.recovered
      ? 'Saved tasks were invalid and have been reset. A backup was kept in this browser.'
      : null,
  )

  const replaceTasks = (nextTasks: TodoPreviewTask[]) => {
    setTasks(nextTasks)
    if (!saveTodoPreviewState(projectId, nextTasks)) {
      setStorageNotice('This browser could not save the task list. Changes remain in this session.')
    }
  }

  const addTask = () => {
    const title = draft.trim()
    if (!title) return

    replaceTasks([
      ...tasks,
      {
        id: createTaskId(),
        title,
        completed: false,
        createdAt: new Date().toISOString(),
      },
    ])
    setDraft('')
  }

  const toggleTask = (taskId: string) => {
    replaceTasks(tasks.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task)))
  }

  const deleteTask = (taskId: string) => {
    replaceTasks(tasks.filter((task) => task.id !== taskId))
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })
  const openTaskCount = tasks.filter((task) => !task.completed).length

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_220px]">
      <div>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h4 className="text-2xl font-semibold" style={{ color: app.theme.text }}>
              {app.title}
            </h4>
            <p className="mt-2 max-w-xl text-sm leading-6 opacity-70">{app.subtitle}</p>
          </div>
          <p className="text-sm opacity-65">
            {openTaskCount} open {openTaskCount === 1 ? 'task' : 'tasks'}
          </p>
        </div>

        <form
          className="mt-5 flex flex-col gap-2 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault()
            addTask()
          }}
        >
          <label htmlFor="generated-todo-input" className="sr-only">
            Add a task
          </label>
          <input
            id="generated-todo-input"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={120}
            placeholder="Add the next concrete action"
            className="h-11 min-w-0 flex-1 rounded-xl border bg-white/80 px-4 text-sm shadow-sm outline-none placeholder:opacity-50"
            style={{ borderColor: `${app.theme.text}26`, color: app.theme.text }}
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            style={{ backgroundColor: app.theme.accent }}
          >
            <Plus className="size-4" aria-hidden="true" />
            Add task
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2" aria-label="Task filters">
          {(['all', 'active', 'completed'] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className="rounded-full px-3 py-1.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: filter === option ? app.theme.text : 'rgba(255,255,255,0.62)',
                color: filter === option ? app.theme.background : app.theme.text,
              }}
            >
              {option[0]?.toUpperCase()}
              {option.slice(1)}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-black/5 bg-white/75 p-2 shadow-sm">
          {visibleTasks.length ? (
            <ul aria-label="Generated todo tasks" className="space-y-1">
              {visibleTasks.map((task) => (
                <li
                  key={task.id}
                  className="group flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-black/[0.035]"
                >
                  <button
                    type="button"
                    aria-label={
                      task.completed ? `Mark ${task.title} as active` : `Mark ${task.title} as complete`
                    }
                    aria-pressed={task.completed}
                    onClick={() => toggleTask(task.id)}
                    className="flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors"
                    style={{
                      borderColor: task.completed ? app.theme.accent : `${app.theme.text}35`,
                      backgroundColor: task.completed ? app.theme.accent : 'transparent',
                      color: 'white',
                    }}
                  >
                    {task.completed ? <Check className="size-4" aria-hidden="true" /> : null}
                  </button>
                  <span
                    className={`min-w-0 flex-1 break-words text-sm ${
                      task.completed ? 'line-through opacity-50' : ''
                    }`}
                    style={{ color: app.theme.text }}
                  >
                    {task.title}
                  </span>
                  <button
                    type="button"
                    aria-label={`Delete ${task.title}`}
                    onClick={() => deleteTask(task.id)}
                    className="flex size-8 shrink-0 items-center justify-center rounded-lg opacity-45 transition-opacity hover:opacity-100"
                    style={{ color: app.theme.text }}
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium" style={{ color: app.theme.text }}>
                {filter === 'completed'
                  ? 'No completed tasks yet.'
                  : filter === 'active'
                    ? 'No active tasks. Add one to keep moving.'
                    : 'No tasks yet. Add your first action above.'}
              </p>
            </div>
          )}
        </div>

        {storageNotice ? (
          <p role="status" className="mt-3 text-xs leading-5 opacity-70">
            {storageNotice}
          </p>
        ) : (
          <p className="mt-3 text-xs opacity-55">
            Tasks stay in this browser and are scoped to this project.
          </p>
        )}
      </div>

      <aside className="rounded-2xl border border-black/5 bg-white/65 p-4 shadow-sm">
        <p className="text-xs font-semibold opacity-55">Template behavior</p>
        <ul className="mt-3 space-y-3">
          {app.features.map((feature) => (
            <li key={feature.id}>
              <p className="text-sm font-semibold" style={{ color: app.theme.text }}>
                {feature.label}
              </p>
              <p className="mt-1 text-xs leading-5 opacity-65">{feature.description}</p>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  )
}

export default TodoPreview
