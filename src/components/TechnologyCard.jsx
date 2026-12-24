const badgeStyles = {
  Popular: 'bg-sky-50 text-sky-600 border-sky-100',
  Versatile: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  Fast: 'bg-orange-50 text-orange-600 border-orange-100',
  'Full-Stack': 'bg-slate-100 text-slate-700 border-slate-200',
  Standard: 'bg-green-50 text-green-600 border-green-100',
  'Top SQL': 'bg-blue-50 text-blue-600 border-blue-100',
  Cache: 'bg-red-50 text-red-600 border-red-100',
  Ubiquitous: 'bg-amber-50 text-amber-600 border-amber-100',
  Essential: 'bg-blue-50 text-blue-600 border-blue-100',
  Robust: 'bg-sky-50 text-sky-600 border-sky-100',
  Modern: 'bg-cyan-50 text-cyan-600 border-cyan-100',
  Containers: 'bg-sky-50 text-sky-600 border-sky-100',
}

export default function TechnologyCard({ technology, isAdded, onAdd }) {
  const { name, category, description, icon, rating, difficulty, badge } = technology

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-200 hover:shadow-lg lg:p-4 xl:p-5">
      <div className="flex items-start justify-between">
        <span className="grid size-14 place-items-center rounded-xl bg-slate-50 transition-transform duration-300 group-hover:scale-110">
          <img src={icon} alt={`${name} logo`} className="size-9" />
        </span>
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeStyles[badge] ?? badgeStyles.Popular}`}>
          {badge}
        </span>
      </div>

      <h3 className="group-hover:text-brand mt-4 w-fit text-lg font-bold">{name}</h3>
      <p className="mt-2 mb-4 text-sm leading-relaxed text-slate-500">{description}</p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-1 border-t border-slate-100 pt-3 text-xs text-slate-600">
        <span className="rounded bg-slate-100 px-2 py-1 font-medium">{category}</span>
        <span>{difficulty}</span>
        <span className="font-semibold">
          <span className="text-amber-400">★</span> {rating}
        </span>
      </div>

      {/* A disabled button ignores clicks, so the wrapper catches a second try and shows the warning */}
      <div className="mt-4" onClick={isAdded ? () => onAdd(technology) : undefined}>
        <button
          type="button"
          disabled={isAdded}
          onClick={() => onAdd(technology)}
          className="bg-ink hover:bg-brand w-full cursor-pointer rounded-lg py-2.5 text-sm font-semibold text-white transition active:scale-95 disabled:pointer-events-none disabled:bg-slate-100 disabled:text-slate-400"
        >
          {isAdded ? '✓ Added to Stack' : 'Add to Stack'}
        </button>
      </div>
    </article>
  )
}