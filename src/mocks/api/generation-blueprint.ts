import type {
  AgentRunStage,
  GeneratedAppFeature,
  GeneratedAppKind,
  GeneratedAppSpec,
  ProjectInput,
} from '../../types/builder'

export type PlannedAgentEvent = {
  stage: AgentRunStage
  agentId: string
  message: string
}

export type GenerationBlueprint = {
  app: GeneratedAppSpec
  summary: string
  sections: Array<{ id: string; title: string; description: string }>
  techStack: string[]
  events: PlannedAgentEvent[]
}

type GenerationInput = Pick<ProjectInput, 'name' | 'prompt' | 'projectType' | 'buildMode' | 'agents'>

function classifyKind(prompt: string): { kind: GeneratedAppKind; confidence: number } {
  const normalized = prompt.toLowerCase()

  if (/\b2048\b|numbered tiles|tile[- ]merging game/.test(normalized)) {
    return { kind: 'game-2048', confidence: 0.99 }
  }

  if (/\bexpense report\b|\breimbursement\b|\bexpense tracker\b|报销|费用清单/.test(normalized)) {
    return { kind: 'expense-report', confidence: 0.98 }
  }

  if (
    /\b(todo|to-do|task list|task manager|checklist|kanban)\b|mark .* complete|待办|任务清单|任务管理|清单应用/.test(
      normalized,
    )
  ) {
    return { kind: 'todo', confidence: 0.97 }
  }

  return { kind: 'generic-landing', confidence: 0.42 }
}

function createFeatures(input: GenerationInput, kind: GeneratedAppKind): GeneratedAppFeature[] {
  if (kind === 'game-2048') {
    return [
      {
        id: 'board',
        label: '4×4 board',
        description: 'A compact board that stays playable on desktop and mobile.',
      },
      {
        id: 'merge',
        label: 'Tile merging',
        description: 'Move every tile and merge equal values in one direction.',
      },
      {
        id: 'score',
        label: 'Score tracking',
        description: 'Add the value of merged tiles to the current score.',
      },
      {
        id: 'restart',
        label: 'Restart and game over',
        description: 'Restore a clean board and detect when no moves remain.',
      },
    ]
  }

  if (kind === 'todo') {
    return [
      {
        id: 'create',
        label: 'Create tasks',
        description: 'Add a task from a short, focused input.',
      },
      {
        id: 'complete',
        label: 'Complete tasks',
        description: 'Toggle tasks between active and complete.',
      },
      {
        id: 'filter',
        label: 'Filter work',
        description: 'Switch between all, active and completed tasks.',
      },
      {
        id: 'persist',
        label: 'Keep progress',
        description: 'Restore tasks after the page is refreshed.',
      },
    ]
  }

  if (kind === 'expense-report') {
    const features: GeneratedAppFeature[] = [
      {
        id: 'add-entry',
        label: 'Expense entries',
        description: 'Record a description, category and amount.',
      },
      {
        id: 'category',
        label: 'Categories',
        description: 'Organize spending into clear reporting groups.',
      },
      {
        id: 'total',
        label: 'Running total',
        description: 'Keep the current expense total visible.',
      },
    ]

    if (/\bfilters?\b|分类筛选|筛选/.test(input.prompt.toLowerCase())) {
      features.push({
        id: 'filter',
        label: 'Category filter',
        description: 'Filter entries and recalculate the visible total.',
      })
    }

    features.push({
      id: 'persist',
      label: 'Keep records',
      description: 'Restore submitted expenses after a page refresh.',
    })

    return features
  }

  return [
    {
      id: 'concept',
      label: 'Focused concept',
      description: 'Turn the brief into a clear primary screen.',
    },
    {
      id: 'interaction',
      label: 'Primary interaction',
      description: 'Provide one meaningful action the visitor can try.',
    },
    {
      id: 'responsive',
      label: 'Responsive canvas',
      description: 'Keep the concept usable across desktop and mobile.',
    },
  ]
}

function truncate(value: string, length = 150): string {
  if (value.length <= length) return value
  return `${value.slice(0, length - 1).trimEnd()}…`
}

function createApp(input: GenerationInput): GeneratedAppSpec {
  const classification = classifyKind(input.prompt)
  const features = createFeatures(input, classification.kind)

  if (classification.kind === 'game-2048') {
    return {
      ...classification,
      title: input.name || '2048',
      subtitle: 'Merge matching tiles, build toward 2048, and protect your score.',
      features,
      theme: {
        mode: 'light',
        accent: '#ed8b3a',
        background: '#faf8ef',
        surface: '#eee4da',
        text: '#776e65',
      },
    }
  }

  if (classification.kind === 'todo') {
    return {
      ...classification,
      title: input.name || 'Today',
      subtitle: 'Keep the next action visible and completed work out of the way.',
      features,
      theme: {
        mode: 'light',
        accent: '#2563eb',
        background: '#f4f7fb',
        surface: '#ffffff',
        text: '#172033',
      },
    }
  }

  if (classification.kind === 'expense-report') {
    return {
      ...classification,
      title: input.name || 'Expense report',
      subtitle: 'Record spending by category and keep the total visible.',
      features,
      theme: {
        mode: 'light',
        accent: '#15803d',
        background: '#f5faf6',
        surface: '#ffffff',
        text: '#17351f',
      },
    }
  }

  return {
    ...classification,
    title: input.name || 'New product concept',
    subtitle: truncate(input.prompt),
    features,
    theme: {
      mode: 'dark',
      accent: '#4267ff',
      background: '#17181d',
      surface: '#252731',
      text: '#f8f9ff',
    },
  }
}

function appLabel(kind: GeneratedAppKind): string {
  if (kind === 'game-2048') return '2048 game'
  if (kind === 'todo') return 'todo app'
  if (kind === 'expense-report') return 'expense report app'
  return 'interactive landing concept'
}

function createEvents(input: GenerationInput, app: GeneratedAppSpec): PlannedAgentEvent[] {
  const selected = new Set(input.agents)
  const featureSummary = app.features
    .slice(0, 3)
    .map((feature) => feature.label.toLowerCase())
    .join(', ')
  const label = appLabel(app.kind)
  const events: PlannedAgentEvent[] = [
    {
      stage: 'validating',
      agentId: 'team-leader',
      message: `Validated the ${label} brief and selected ${input.agents.length} agent${input.agents.length === 1 ? '' : 's'}.`,
    },
  ]

  if (selected.has('research-agent')) {
    events.push({
      stage: 'researching',
      agentId: 'research-agent',
      message: `Detected a ${label} workflow and prioritized ${featureSummary}.`,
    })
  }

  if (selected.has('product-manager-agent')) {
    events.push({
      stage: 'planning',
      agentId: 'product-manager-agent',
      message: `Scoped ${app.features.length} capabilities, including ${featureSummary}.`,
    })
  }

  if (selected.has('architect-agent')) {
    events.push({
      stage: 'designing',
      agentId: 'architect-agent',
      message: `Planned the ${label} state model, controls and responsive layout.`,
    })
  }

  if (selected.has('engineer-agent')) {
    events.push({
      stage: 'coding',
      agentId: 'engineer-agent',
      message: `Implemented the ${label} preview with ${featureSummary}.`,
    })
  }

  if (selected.has('seo-agent')) {
    events.push({
      stage: 'reviewing',
      agentId: 'seo-agent',
      message: `Reviewed the ${app.title} page language and launch readiness.`,
    })
  }

  if (selected.has('ads-agent')) {
    events.push({
      stage: 'reviewing',
      agentId: 'ads-agent',
      message: `Drafted a launch message around ${app.features[0]?.label.toLowerCase() ?? 'the primary value'}.`,
    })
  }

  events.push({
    stage: 'generated',
    agentId: 'team-leader',
    message: `Interactive ${label} preview is ready to try.`,
  })

  return events
}

// 单一生成蓝图模块：调用方只提供项目输入，内部负责分类、规格、文案和 Agent 事件。
export function buildGenerationBlueprint(input: GenerationInput): GenerationBlueprint {
  const app = createApp(input)

  if (app.kind === 'game-2048') {
    return {
      app,
      summary:
        'Generated a playable 2048 game with a responsive 4×4 board, keyboard controls, score tracking, restart and game-over detection.',
      sections: [
        {
          id: 'game-board',
          title: 'Game board',
          description: 'A 4×4 tile surface with move and merge behavior.',
        },
        {
          id: 'score',
          title: 'Scoring',
          description: 'Merged values increase the current score.',
        },
        {
          id: 'controls',
          title: 'Controls',
          description: 'Arrow keys and on-screen controls support desktop and mobile.',
        },
        {
          id: 'game-state',
          title: 'Game state',
          description: 'Restart restores the board and game over appears when no moves remain.',
        },
      ],
      techStack: [
        'React state reducer',
        'Keyboard controls',
        'Deterministic tile generator',
        'Responsive game board',
      ],
      events: createEvents(input, app),
    }
  }

  if (app.kind === 'todo') {
    return {
      app,
      summary:
        'Generated a working todo app with task creation, completion, filtering, deletion and browser persistence.',
      sections: [
        {
          id: 'task-input',
          title: 'Task input',
          description: 'Create a task and keep focus on the next action.',
        },
        {
          id: 'task-list',
          title: 'Task list',
          description: 'Complete, restore and remove tasks in one place.',
        },
        {
          id: 'filters',
          title: 'Filters',
          description: 'Switch between all, active and completed work.',
        },
        {
          id: 'persistence',
          title: 'Persistence',
          description: 'Tasks are restored after a page refresh.',
        },
      ],
      techStack: ['React state', 'Accessible forms', 'Filtered selectors', 'Local persistence'],
      events: createEvents(input, app),
    }
  }

  if (app.kind === 'expense-report') {
    const hasFilter = app.features.some((feature) => feature.id === 'filter')

    return {
      app,
      summary: hasFilter
        ? 'Generated an expense report with categorized entries, a running total, category filtering and browser persistence.'
        : 'Generated an expense report with categorized entries, a running total and browser persistence.',
      sections: [
        {
          id: 'expense-entry',
          title: 'Expense entry',
          description: 'Capture a description, category and amount for each expense.',
        },
        {
          id: 'expense-list',
          title: 'Expense list',
          description: 'Review recorded spending in one compact report.',
        },
        {
          id: 'expense-total',
          title: 'Running total',
          description: 'Keep the current total visible as records change.',
        },
        {
          id: 'expense-filter',
          title: hasFilter ? 'Category filter' : 'Persistence',
          description: hasFilter
            ? 'Filter by category and recalculate the visible total.'
            : 'Restore recorded expenses after a page refresh.',
        },
      ],
      techStack: [
        'React state',
        'Categorized expense model',
        'Computed totals',
        hasFilter ? 'Filtered selectors' : 'Local persistence',
      ],
      events: createEvents(input, app),
    }
  }

  return {
    app,
    summary: `Generated a generic interactive concept for ${app.title}. No specialized app template matched this brief.`,
    sections: [
      { id: 'concept', title: 'Concept', description: 'A focused canvas based on the supplied brief.' },
      {
        id: 'primary-action',
        title: 'Primary action',
        description: 'One visible interaction to validate the idea.',
      },
      {
        id: 'next-step',
        title: 'Next step',
        description: 'Refine the brief to reveal a more specialized app template.',
      },
    ],
    techStack: ['Responsive canvas', 'Local interaction', 'Prompt-derived copy'],
    events: createEvents(input, app),
  }
}

export type { GenerationInput }
