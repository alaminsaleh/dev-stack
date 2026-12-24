import { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TechnologySection from './components/TechnologySection.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [technologies, setTechnologies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [stack, setStack] = useState([])

  // Runs once after the first render and loads the JSON file
  useEffect(() => {
    async function loadTechnologies() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}technologies.json`)
        if (!response.ok) throw new Error('Request failed')
        setTechnologies(await response.json())
      } catch {
        setError('Could not load technologies. Please refresh the page.')
      } finally {
        setLoading(false)
      }
    }
    loadTechnologies()
  }, [])

  function addToStack(technology) {
    const alreadyAdded = stack.some((item) => item.id === technology.id)
    if (alreadyAdded) {
      toast.warning(`${technology.name} is already in your stack.`)
      return
    }
    setStack([...stack, technology])
    toast.success(`${technology.name} added to your stack.`)
  }

  function removeFromStack(technology) {
    setStack(stack.filter((item) => item.id !== technology.id))
    toast.info(`${technology.name} removed from your stack.`)
  }

  function removeAll() {
    setStack([])
    toast.info('All technologies removed from your stack.')
  }

  return (
    <div className="min-h-screen bg-white font-sans text-ink antialiased">
      <Navbar />
      <main>
        <Hero />
        <TechnologySection
          technologies={technologies}
          loading={loading}
          error={error}
          stack={stack}
          onAdd={addToStack}
          onRemove={removeFromStack}
          onRemoveAll={removeAll}
        />
      </main>
      <Footer />
      <ToastContainer position="bottom-right" autoClose={2000} />
    </div>
  )
}
