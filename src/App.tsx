import { useEffect, useState, type CSSProperties } from 'react'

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

function OhmsLawPage() {
  const [voltage, setVoltage] = useState(6)
  const [resistance, setResistance] = useState(20)
  const current = resistance > 0 ? voltage / resistance : 0

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col justify-between gap-4 border-b-2 border-ink pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Experiment 01</p>
          <h1 className="mt-2 text-3xl font-black sm:text-5xl">Ohm&apos;s Law</h1>
        </div>
        <p className="formula border-2 border-ink bg-yellow px-3 py-2 text-sm font-bold">
          I = V / R
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[340px_1fr]">
        <section className="border-2 border-ink bg-white p-5" aria-label="Circuit controls">
          <h2 className="text-xl font-black">Circuit controls</h2>

          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <label htmlFor="voltage" className="font-bold">
                Voltage
              </label>
              <output htmlFor="voltage" className="value-box">
                {voltage} V
              </output>
            </div>
            <input
              id="voltage"
              type="range"
              min="0"
              max="12"
              step="0.5"
              value={voltage}
              onChange={(event) => setVoltage(Number(event.target.value))}
              className="lab-slider"
            />
            <div className="mt-2 flex justify-between text-xs font-bold text-muted">
              <span>0 V</span>
              <span>12 V</span>
            </div>
          </div>

          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between">
              <label htmlFor="resistance" className="font-bold">
                Resistance
              </label>
              <output htmlFor="resistance" className="value-box">
                {resistance} Ω
              </output>
            </div>
            <input
              id="resistance"
              type="range"
              min="1"
              max="100"
              step="1"
              value={resistance}
              onChange={(event) => setResistance(Number(event.target.value))}
              className="lab-slider"
            />
            <div className="mt-2 flex justify-between text-xs font-bold text-muted">
              <span>1 Ω</span>
              <span>100 Ω</span>
            </div>
          </div>

          <div className="mt-7 border-t-2 border-ink pt-5">
            <p className="text-sm font-bold text-muted">Calculated current</p>
            <p className="mt-1 text-4xl font-black text-blue">
              {current.toFixed(3)} <span className="text-lg">A</span>
            </p>
          </div>
        </section>

        <section
          className="experiment-canvas min-h-[420px] border-2 border-ink bg-paper p-4 sm:p-6"
          aria-label="Ohm's Law circuit visualization"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-black uppercase tracking-[0.12em]">Live circuit</p>
            <p className="status-light">
              <span aria-hidden="true" />
              {voltage === 0 ? 'No power' : 'Active'}
            </p>
          </div>

          <div className="circuit-grid mt-5 flex min-h-[330px] items-center justify-center overflow-hidden border-2 border-ink bg-white px-4">
            <div className="circuit" aria-label={`Voltage ${voltage} volts, resistance ${resistance} ohms`}>
              <div className="battery" aria-hidden="true">
                <span className="battery-plus">+</span>
                <strong>{voltage}</strong>
                <span>V</span>
              </div>
              <div className="wire wire-top" aria-hidden="true" />
              <div className="wire wire-right" aria-hidden="true" />
              <div className="wire wire-bottom" aria-hidden="true" />
              <div className="wire wire-left" aria-hidden="true" />
              <div className="resistor" aria-hidden="true">
                <span />
                <strong>{resistance} Ω</strong>
              </div>
              <div
                className="electron-path"
                style={{ '--speed': `${Math.max(1.2, 8 - current * 5)}s` } as CSSProperties}
                aria-hidden="true"
              >
                {voltage > 0 && resistance > 0 && <span className="electron" />}
              </div>
            </div>
          </div>
        </section>
      </div>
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
      {route === 'ohms-law' ? <OhmsLawPage /> : <HomePage />}
    </div>
  )
}
