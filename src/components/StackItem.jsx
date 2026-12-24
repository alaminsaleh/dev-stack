export default function StackItem({ technology, onRemove }) {
  return (
    <li className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
      <img src={technology.icon} alt="" className="size-8" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold">{technology.name}</p>
        <p className="text-xs text-slate-400">{technology.category}</p>
      </div>
      <button
        type="button"
        aria-label={`Remove ${technology.name}`}
        onClick={() => onRemove(technology)}
        className="cursor-pointer px-1 text-lg text-slate-400 hover:text-red-600"
      >
        ✕
      </button>
    </li>
  )
}
