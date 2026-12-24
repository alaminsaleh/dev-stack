export default function Brand() {
  return (
    <a href="#home" className="group flex items-center gap-1.5 max-[359px]:gap-1 sm:gap-2.5">
      <span className="bg-brand grid size-7 place-items-center rounded-xl text-white shadow-md shadow-slate-300 transition duration-300 group-hover:-rotate-6 group-hover:scale-110 max-[359px]:size-5 max-[359px]:rounded-md sm:size-9">
        <svg
          className="size-4 max-[359px]:size-3 sm:size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" />
          <path d="M3 12l9 4.5 9-4.5" />
          <path d="M3 16.5L12 21l9-4.5" />
        </svg>
      </span>
      <span className="text-base font-extrabold tracking-tight whitespace-nowrap max-[359px]:text-sm sm:text-xl">
        Dev <span className="text-brand">Stack</span>
      </span>
    </a>
  )
}