import { useState } from 'react'

const MAX_CURRENT_AMPS = 12

function CircuitDiagram({
  voltage,
  resistance,
  current,
  brightness,
}: {
  voltage: number
  resistance: number
  current: number
  brightness: number
}) {
  return (
    <svg
      className="circuit-diagram"
      viewBox="0 0 640 360"
      role="img"
      aria-labelledby="circuit-title circuit-description"
    >
      <title id="circuit-title">Interactive DC circuit</title>
      <desc id="circuit-description">
        A {voltage.toFixed(2)} volt battery, {resistance} ohm resistor, light bulb, and
        ammeter connected in series. The ammeter reads {current.toFixed(2)} amperes.
        Bulb brightness is an illustration of current, not measured light output.
      </desc>

      <g className="circuit-wires" aria-hidden="true">
        <path d="M150 80H270 M390 80H530V122 M530 208V280H465 M320 280H150V197 M150 173V80" />
      </g>

      <g className="circuit-battery" aria-label={`Battery: ${voltage.toFixed(2)} volts`}>
        <line x1="129" y1="173" x2="171" y2="173" />
        <line x1="139" y1="197" x2="161" y2="197" />
        <text x="179" y="178" className="circuit-polarity">+</text>
        <text x="179" y="202" className="circuit-polarity">−</text>
        <text x="90" y="232" className="circuit-part-label">{voltage.toFixed(2)} V</text>
      </g>

      <g className="circuit-resistor" aria-label={`Resistor: ${resistance} ohms`}>
        <path d="M270 80L282 62L298 98L314 62L330 98L346 62L362 98L378 62L390 80" />
        <rect x="295" y="30" width="70" height="22" />
        <text x="330" y="46" textAnchor="middle" className="circuit-part-label">
          {resistance} Ω
        </text>
      </g>

      <g className="circuit-bulb" aria-label={`Light bulb, illustrative brightness ${Math.round(brightness * 100)} percent`}>
        <circle className="bulb-halo" cx="530" cy="165" r="52" style={{ opacity: brightness * 0.65 }} />
        <circle
          className={brightness > 0 ? 'bulb-globe bulb-globe-on' : 'bulb-globe'}
          cx="530"
          cy="165"
          r="43"
          style={{ opacity: brightness > 0 ? 0.2 + brightness * 0.8 : 1 }}
        />
        <path className="bulb-filament" d="M518 165L526 157L534 173L542 165" />
        <path className="bulb-base" d="M514 208H546V221H514ZM518 227H542V236H518Z" />
        <text x="530" y="257" textAnchor="middle" className="circuit-part-label">
          BULB
        </text>
      </g>

      <g className="circuit-ammeter" aria-label={`Digital ammeter: ${current.toFixed(2)} amperes`}>
        <rect x="320" y="243" width="145" height="74" />
        <rect className="ammeter-screen" x="331" y="252" width="123" height="55" />
        <text className="ammeter-reading" x="392.5" y="279" textAnchor="middle">
          {current.toFixed(2)}
        </text>
        <text className="ammeter-unit" x="392.5" y="299" textAnchor="middle">A</text>
        <text x="392.5" y="333" textAnchor="middle" className="circuit-part-label">
          AMMETER
        </text>
      </g>
    </svg>
  )
}

export default function OhmsLawExperiment() {
  const [voltage, setVoltage] = useState(6)
  const [resistance, setResistance] = useState(20)
  const current = voltage / resistance
  const brightness = Math.min(current / MAX_CURRENT_AMPS, 1)

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex flex-col justify-between gap-4 border-b-2 border-ink pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Experiment 01 / Circuits</p>
          <h1 className="mt-2 text-3xl font-black sm:text-5xl">Ohm&apos;s Law</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">
            Explore how voltage and resistance affect the current flowing through a
            simple series circuit.
          </p>
        </div>
        <p className="formula self-start border-2 border-ink bg-yellow px-3 py-2 text-sm font-bold sm:self-auto">
          I = V / R
        </p>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
        <section className="border-2 border-ink bg-white p-5" aria-label="Circuit controls">
          <h2 className="text-xl font-black">Circuit controls</h2>

          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <label htmlFor="voltage" className="font-bold">Voltage</label>
              <output htmlFor="voltage" className="value-box">{voltage.toFixed(2)} V</output>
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
              aria-valuetext={`${voltage.toFixed(2)} volts`}
            />
            <div className="mt-2 flex justify-between text-xs font-bold text-muted">
              <span>0 V</span>
              <span>12 V</span>
            </div>
          </div>

          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between gap-2">
              <label htmlFor="resistance" className="font-bold">Resistance</label>
              <output htmlFor="resistance" className="value-box">{resistance.toFixed(2)} Ω</output>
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
              aria-valuetext={`${resistance.toFixed(2)} ohms`}
            />
            <div className="mt-2 flex justify-between text-xs font-bold text-muted">
              <span>1 Ω</span>
              <span>100 Ω</span>
            </div>
          </div>
        </section>

        <section className="experiment-canvas border-2 border-ink bg-paper p-4 sm:p-6" aria-label="Circuit visualization">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-black uppercase tracking-[0.12em]">Live circuit</p>
            <p className="status-light" aria-live="polite">
              <span aria-hidden="true" />
              {current === 0 ? 'No current' : 'Circuit active'}
            </p>
          </div>
          <div className="circuit-grid mt-5 flex min-h-[250px] items-center justify-center overflow-hidden border-2 border-ink bg-white p-3 sm:min-h-[350px] sm:p-6">
            <CircuitDiagram
              voltage={voltage}
              resistance={resistance}
              current={current}
              brightness={brightness}
            />
          </div>
          <p className="mt-3 text-xs leading-5 text-muted">
            Bulb brightness is an illustrative indicator of increasing current; it
            does not represent actual bulb power or measured light output.
          </p>
        </section>
      </div>

      <section className="mt-6" aria-label="Live results" aria-live="polite">
        <h2 className="mb-3 text-sm font-black uppercase tracking-[0.12em]">Live results</h2>
        <dl className="grid gap-3 sm:grid-cols-3">
          <div className="result-card">
            <dt>Voltage</dt>
            <dd>{voltage.toFixed(2)} <span>V</span></dd>
          </div>
          <div className="result-card">
            <dt>Resistance</dt>
            <dd>{resistance.toFixed(2)} <span>Ω</span></dd>
          </div>
          <div className="result-card result-card-current">
            <dt>Current (I = V / R)</dt>
            <dd>{current.toFixed(2)} <span>A</span></dd>
          </div>
        </dl>
      </section>
    </main>
  )
}
