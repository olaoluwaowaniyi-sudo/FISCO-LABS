import { useEffect, useState } from 'react'
import OhmsLawExperiment from './OhmsLawExperiment'

type Route = 'home' | 'ohms-law'

function getRoute(): Route {
  return window.location.hash === '#/ohms-law' ? 'ohms-law' : 'home'
}

function Nav({ route }: { route: Route }) {
  return (
    <header className="border-b-2 border-ink bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#/"
          className="brand text-lg font-black tracking-[0.08em] text-ink no-underline"
          aria-label="FISCO LABS home"
        >
          FISCO<span className="text-blue"> LABS</span>
        </a>
        <nav className="flex items-center gap-2" aria-label="Main navigation">
          <a
            href="#/"
            className={`nav-link ${route === 'home' ? 'nav-link-active' : ''}`}
          >
            Home
          </a>
          <a
            href="#/ohms-law"
            className={`nav-link ${route === 'ohms-law' ? 'nav-link-active' : ''}`}
          >
            Ohm&apos;s Law
          </a>
        </nav>
      </div>
    </header>
  )
}

function HomePage() {
  const [question, setQuestion] = useState('')
  const [message, setMessage] = useState('')

  function generateExperiment() {
    const trimmed = question.trim()
    if (!trimmed) {
      setMessage('Please enter a physics question before generating an experiment.')
      return
    }

    setMessage(
      'Experiment prompt saved. AI experiment generation is not connected yet. Try the Ohm’s Law lab below.',
    )
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_280px] lg:py-16">
      <section>
        <p className="eyebrow">Virtual science laboratory</p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-black tracking-tight text-ink sm:text-6xl">
          Test physics. <span className="text-blue">See it happen.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
          Explore real physical relationships through focused, interactive
          experiments built for curious secondary and high school learners.
        </p>

        <div className="mt-8 border-2 border-ink bg-white p-4 shadow-pixel sm:p-6">
          <label htmlFor="physics-question" className="mb-3 block font-bold text-ink">
            Ask a physics question
          </label>
          <textarea
            id="physics-question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            rows={5}
            placeholder="What happens to current when resistance increases?"
            className="w-full resize-y border-2 border-ink bg-paper px-4 py-3 text-ink outline-none placeholder:text-muted focus:border-blue"
          />
          <button type="button" onClick={generateExperiment} className="button-primary mt-4">
            Generate Experiment
          </button>
          {message && (
            <p
              className="mt-4 border-l-4 border-blue bg-blue-soft px-4 py-3 text-sm leading-6 text-ink"
              role="status"
            >
              {message}
            </p>
          )}
        </div>
      </section>

      <aside className="self-start border-2 border-ink bg-yellow p-5">
        <p className="eyebrow">Available lab</p>
        <h2 className="mt-2 text-2xl font-black">01 / CIRCUITS</h2>
        <p className="mt-3 text-sm leading-6 text-ink">
          Change voltage and resistance, then measure the resulting current.
        </p>
        <a href="#/ohms-law" className="button-secondary mt-5 w-full">
          Open Ohm&apos;s Law
        </a>
      </aside>
    </main>
  )
}

export default function App() {
  const [route, setRoute] = useState<Route>(getRoute)

  useEffect(() => {
    const handleHashChange = () => setRoute(getRoute())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <div className="min-h-screen bg-paper">
      <Nav route={route} />
      {route === 'ohms-law' ? <OhmsLawExperiment /> : <HomePage />}
    </div>
  )
}
