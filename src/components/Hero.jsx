import banner from '../assets/banner-stack.png'

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-[1248px] items-center gap-8 px-4 py-8 md:grid-cols-2 lg:py-6">
      <div className="text-center md:text-left">
        <h1 className="font-display text-4xl leading-tight font-extrabold tracking-tight lg:text-5xl xl:text-6xl">
          Build Your Ideal
          <span className="text-brand block">Development Stack</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-600 md:mx-0">
          Explore frontend, backend, database, and tooling options, compare them side by side, and put together the stack
          that fits your next project.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
          <a href="#technologies" className="bg-brand rounded-lg px-4 py-2.5 text-center text-sm font-semibold text-white hover:opacity-90">
            Explore Technologies
          </a>
          <a href="#about" className="rounded-lg border border-slate-200 px-12 py-2.5 text-center text-sm font-medium hover:bg-slate-50">
            Learn More
          </a>
        </div>
      </div>
      <img src={banner} alt="Layered illustration of a development stack" className="-my-6 mx-auto w-full max-w-lg lg:-my-12" />
    </section>
  )
}