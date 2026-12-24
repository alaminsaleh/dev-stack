import TechnologyCard from './TechnologyCard.jsx'
import YourStack from './YourStack.jsx'
import Loader from './Loader.jsx'

export default function TechnologySection({ technologies, loading, error, stack, onAdd, onRemove, onRemoveAll }) {
  let content

  if (loading) {
    content = <Loader />
  } else if (error) {
    content = <p className="py-20 text-center text-red-600">{error}</p>
  } else {
    content = (
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_220px] xl:grid-cols-[minmax(0,1fr)_280px] xl:gap-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:gap-5">
          {technologies.map((technology) => (
            <TechnologyCard
              key={technology.id}
              technology={technology}
              isAdded={stack.some((item) => item.id === technology.id)}
              onAdd={onAdd}
            />
          ))}
        </div>
        <YourStack stack={stack} onRemove={onRemove} onRemoveAll={onRemoveAll} />
      </div>
    )
  }

  return (
    <section id="technologies" className="mx-auto max-w-[1248px] px-4 py-12 lg:py-20">
      <h2 className="font-display text-3xl font-extrabold tracking-tight lg:text-4xl">
        Explore the <span className="text-brand">Technologies</span>
      </h2>
      <p className="mt-2 mb-10 text-slate-500">Add the technologies you like to build your ideal stack.</p>
      {content}
    </section>
  )
}
