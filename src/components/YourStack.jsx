import StackItem from './StackItem.jsx'

export default function YourStack({ stack, onRemove, onRemoveAll }) {
  const isEmpty = stack.length === 0

  return (
    <aside
      id="your-stack"
      className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm lg:sticky lg:p-4 xl:p-5 lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto"
    >
      <h3 className="text-lg font-bold">Your Stack</h3>
      <p className="mt-1 text-sm text-slate-400">
        {isEmpty ? 'No technologies selected yet.' : `${stack.length} Technology Selected`}
      </p>

      {isEmpty ? (
        <p className="mt-4 rounded-xl border border-dashed border-slate-200 py-6 text-center text-sm text-slate-400">
          Your stack is empty.
        </p>
      ) : (
        <>
          <ul className="mt-4 space-y-2">
            {stack.map((technology) => (
              <StackItem key={technology.id} technology={technology} onRemove={onRemove} />
            ))}
          </ul>
          <button
            type="button"
            onClick={onRemoveAll}
            className="mt-8 w-full cursor-pointer rounded-lg border border-red-200 py-2 text-sm font-bold text-red-600 hover:bg-red-50"
          >
            Remove All
          </button>
        </>
      )}
    </aside>
  )
}
