type ShowcasePreviewProps = {
  id: string
}

function PreviewFrame({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <div className={`relative h-full overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute inset-x-0 top-0 flex h-6 items-center gap-1 px-3">
        <span className="size-1 rounded-full bg-black/25" />
        <span className="size-1 rounded-full bg-black/15" />
        <span className="size-1 rounded-full bg-black/10" />
      </div>
      {children}
    </div>
  )
}

// 用纯 CSS 构造六种产品预览，避免直接复制官网受版权保护的媒体素材。
function ShowcasePreview({ id }: ShowcasePreviewProps) {
  if (id === 'saas-landing-page') {
    return (
      <PreviewFrame className="bg-[#dce7e8]">
        <div className="absolute inset-x-5 top-9 flex items-center justify-between text-[6px] font-semibold text-slate-800">
          <span>FIELDNOTE</span>
          <span>Product&nbsp;&nbsp; Pricing&nbsp;&nbsp; Log in</span>
        </div>
        <div className="absolute bottom-7 left-6 max-w-[46%]">
          <p className="text-[7px] font-medium uppercase tracking-[0.18em] text-slate-500">
            Future of growth
          </p>
          <p className="mt-2 text-2xl font-semibold leading-[0.95] tracking-[-0.04em] text-slate-950">
            The future of effortless growth
          </p>
          <span className="mt-3 inline-flex rounded-full bg-slate-950 px-3 py-1 text-[7px] text-white">
            Start free
          </span>
        </div>
        <div className="absolute -right-8 bottom-2 size-40 rounded-full border-[18px] border-sky-400/60 bg-blue-950/90" />
        <div className="absolute right-0 bottom-0 h-16 w-2/5 bg-gradient-to-l from-emerald-200 to-transparent" />
      </PreviewFrame>
    )
  }

  if (id === 'independent-brands') {
    return (
      <PreviewFrame className="bg-[#eee8dd]">
        <div className="absolute inset-x-5 top-8 flex items-center justify-between text-[6px] font-semibold text-stone-800">
          <span>FAIRE</span>
          <span>Shop by category&nbsp;&nbsp; Brands&nbsp;&nbsp; Cart</span>
        </div>
        <div className="absolute bottom-0 left-0 h-4/5 w-3/5 bg-[#c8c3b7]">
          <div className="absolute bottom-0 left-[18%] h-[72%] w-[48%] rounded-t-[45%] bg-[#8d9182]" />
          <div className="absolute bottom-[38%] left-[33%] size-12 rounded-full bg-[#d9c3aa]" />
          <div className="absolute bottom-[30%] left-[27%] h-10 w-16 rounded-full bg-stone-800/80" />
        </div>
        <div className="absolute right-5 bottom-8 w-[34%]">
          <p className="text-2xl font-medium italic leading-[0.9] tracking-[-0.04em] text-stone-950">
            Discover independent brands
          </p>
          <p className="mt-3 text-[7px] text-stone-600">Thoughtful goods from small makers.</p>
        </div>
      </PreviewFrame>
    )
  }

  if (id === 'film-studio-website') {
    return (
      <PreviewFrame className="bg-[#28221b]">
        <div className="absolute inset-x-5 top-8 flex items-center justify-between text-[6px] font-semibold text-white/70">
          <span>LUMEN</span>
          <span>Work&nbsp;&nbsp; Studio&nbsp;&nbsp; Contact</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[72%] bg-[radial-gradient(circle_at_62%_25%,#f7dca5_0%,#c99855_18%,#5d4a2e_44%,#28221b_72%)]" />
        <div className="absolute bottom-4 left-5 h-16 w-10 rounded-t-full bg-black/70" />
        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-5xl font-medium tracking-[-0.06em] text-white">
          Lumen
        </p>
        <div className="absolute bottom-7 right-6 text-right text-[6px] text-white/70">
          Stories for the big screen
        </div>
      </PreviewFrame>
    )
  }

  if (id === 'recommendation-platform') {
    return (
      <PreviewFrame className="bg-[#e7e3d8]">
        <div className="absolute inset-x-5 top-8 flex items-center justify-between text-[6px] font-semibold text-stone-800">
          <span>FOUND</span>
          <span>Discover&nbsp;&nbsp; Collections&nbsp;&nbsp; Profile</span>
        </div>
        <div className="absolute inset-x-8 top-16 bottom-5 grid grid-cols-3 gap-2">
          <div className="space-y-2">
            <div className="h-12 rounded bg-[#9ca7a1]" />
            <div className="h-16 rounded bg-[#d8cfac]" />
          </div>
          <div className="rounded bg-white p-3 text-center shadow-sm">
            <p className="text-[10px] font-medium leading-tight text-stone-900">
              Recommendations worth keeping
            </p>
            <p className="mt-2 text-[6px] text-stone-500">Chosen by real people</p>
            <div className="mt-3 grid grid-cols-3 gap-1">
              <div className="h-8 rounded bg-orange-300" />
              <div className="h-8 rounded bg-emerald-300" />
              <div className="h-8 rounded bg-sky-300" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-16 rounded bg-[#b7c2bc]" />
            <div className="h-12 rounded bg-[#c7b7a2]" />
          </div>
        </div>
      </PreviewFrame>
    )
  }

  if (id === 'creative-videos') {
    return (
      <PreviewFrame className="bg-[#c9dbcb]">
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-[#8f9b91]" />
        <div className="absolute inset-x-0 bottom-[36%] h-px bg-white/80" />
        <div className="absolute bottom-7 left-1/2 h-16 w-36 -translate-x-1/2 rounded-[48%] bg-orange-500 shadow-lg">
          <div className="absolute inset-x-5 top-3 h-7 rounded-t-2xl bg-orange-400" />
          <div className="absolute inset-x-7 top-4 h-4 rounded-sm bg-sky-100/80" />
          <div className="absolute -bottom-2 left-5 size-7 rounded-full border-[5px] border-stone-800 bg-stone-300" />
          <div className="absolute -bottom-2 right-5 size-7 rounded-full border-[5px] border-stone-800 bg-stone-300" />
        </div>
        <div className="absolute left-8 top-20 h-24 w-20 rounded-t-md bg-[#e8e2ce]" />
        <div className="absolute right-7 top-16 h-28 w-16 rounded-t-md bg-[#b7c5c7]" />
      </PreviewFrame>
    )
  }

  return (
    <PreviewFrame className="bg-[#777b79]">
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[#2f3434]" />
      <div className="absolute left-6 top-12 h-24 w-16 rounded-t-sm bg-[#9d9b92]" />
      <div className="absolute right-8 top-8 h-32 w-24 rounded-t-sm bg-[#b4b1a5]" />
      <div className="absolute left-1/2 top-20 h-20 w-20 rounded-t-sm bg-[#8a8e8a]" />
      <div className="absolute bottom-5 left-8 size-3 rotate-12 bg-stone-700" />
      <div className="absolute bottom-8 left-20 size-4 -rotate-12 bg-stone-600" />
      <div className="absolute bottom-4 right-20 size-5 rotate-45 bg-stone-700" />
      <div className="absolute bottom-5 right-8 size-3 bg-stone-500" />
      <div className="absolute bottom-4 right-4 rounded bg-black/40 px-2 py-1 text-[6px] text-white/80">
        Ammo 12
      </div>
    </PreviewFrame>
  )
}

export default ShowcasePreview
