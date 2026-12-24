export default function Brand() {
  return (
    <a href="#home" className="flex items-center gap-1.5 max-[359px]:gap-1 sm:gap-2.5">
      <span className="bg-brand grid size-7 place-items-center rounded-lg text-xs max-[359px]:size-5 max-[359px]:rounded-md max-[359px]:text-[9px] font-bold text-white sm:size-8 sm:text-sm">
        DS
      </span>
      <span className="text-base font-extrabold whitespace-nowrap max-[359px]:text-sm sm:text-xl">
        Dev <span className="text-brand">Stack</span>
      </span>
    </a>
  )
}
