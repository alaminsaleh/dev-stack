export default function Loader() {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-20 text-slate-500">
      <span className="bg-brand size-10 animate-spin rounded-full p-1">
        <span className="block size-full rounded-full bg-white" />
      </span>
      Loading technologies...
    </div>
  )
}
