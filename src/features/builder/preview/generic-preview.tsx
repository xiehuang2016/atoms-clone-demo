import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import type { GeneratedAppSpec } from '../../../types/builder'

type GenericPreviewProps = {
  app: GeneratedAppSpec
}

// 通用模板：明确说明没有匹配专用生成器，同时提供一个可验证的轻量交互。
function GenericPreview({ app }: GenericPreviewProps) {
  const [explored, setExplored] = useState(false)

  return (
    <div>
      <div className="rounded-2xl border border-dashed border-white/20 bg-black/15 p-4">
        <p className="text-sm font-semibold text-amber-200">
          No specialized app template matched this brief.
        </p>
        <p className="mt-2 text-sm leading-6 text-white/65">
          The current local generator currently has dedicated Todo and 2048 templates. This concept keeps the
          brief visible so the limitation is explicit.
        </p>
      </div>

      <div className="mt-6 max-w-2xl">
        <h4 className="text-2xl font-semibold">{app.title}</h4>
        <p className="mt-3 text-sm leading-7 text-white/65">{app.subtitle}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {app.features.map((feature, index) => (
            <article key={feature.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-white/40">Concept {index + 1}</p>
              <h5 className="mt-2 text-sm font-semibold text-white/90">{feature.label}</h5>
              <p className="mt-2 text-xs leading-5 text-white/55">{feature.description}</p>
            </article>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setExplored((current) => !current)}
          className="mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white"
          style={{ backgroundColor: app.theme.accent }}
          aria-pressed={explored}
        >
          {explored ? (
            <Check className="size-4" aria-hidden="true" />
          ) : (
            <ArrowUpRight className="size-4" aria-hidden="true" />
          )}
          {explored ? 'Concept explored' : 'Explore concept'}
        </button>
      </div>
    </div>
  )
}

export default GenericPreview
