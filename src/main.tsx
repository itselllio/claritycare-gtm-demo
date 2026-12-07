import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { defaults, inputs, model } from './model'
import { Accounts, Studio, Pipeline } from './workspace'
import { Copy } from './controls'
import './style.css'

const number = new Intl.NumberFormat('en-US', {maximumFractionDigits: 0})
const money = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: 0})

function Calculator() {
  const [values, setValues] = useState(defaults)
  const result = model(values)
  const dialog = useRef<HTMLDialogElement>(null)
  const details = result ? [
    ['Current review hours', number.format(result.hours) + ' hrs'],
    ['Current labor cost', money.format(result.labor)],
    ['Hours released', number.format(result.released) + ' hrs'],
    ['Gross capacity value', money.format(result.gross)],
  ] : []
  return <section className="wrap calculator" id="calculator" tabIndex={-1} aria-labelledby="calc-title">
    <div className="section-intro"><p className="eyebrow">Interactive calculator</p>
    <h2 id="calc-title">Put a value on review time.</h2>
    <p>Model the annual capacity your team could reclaim from manual prior authorization review.</p></div>
    <div className="calc-grid">
      <div className="panel assumptions">
        <div className="panel-head"><h3>Your assumptions</h3><button className="text-button" onClick={() => setValues(defaults())}>Reset defaults</button></div>
        <p id="calc-help" className="small">Starting values are entirely hypothetical. Use aggregate estimates only.</p>
        <div className="fields">{inputs.map(({label, unit}, index) => {
          const value = Number(values[index])
          const invalid = !values[index].trim() || !Number.isFinite(value) || value < 0 || (index === 0 && !Number.isSafeInteger(value)) || (index === 3 && value > 100)
          return <label key={label}>{label}<span className="input-wrap"><input type="number" min="0" max={index === 3 ? 100 : index === 0 ? Number.MAX_SAFE_INTEGER : undefined} step={index === 0 ? 1 : 'any'} value={values[index]} aria-invalid={invalid} aria-describedby="calc-help calc-error" onChange={event => setValues(values.map((prior, i) => i === index ? event.target.value : prior))}/><span>{unit}</span></span></label>
        })}</div>
        <p id="calc-error" role="status" className="error">{result ? '' : 'Use finite, nonnegative values, a whole request count, and a workload reduction from 0% to 100%. Reduce very large inputs if totals exceed the model range.'}</p>
      </div>
      <div className="panel projection">
        <div aria-live="polite" aria-atomic="true">
          <p className="eyebrow">Illustrative annual scenario</p>
          <h3>Net capacity value</h3>
          <p className="total">{result ? money.format(result.net) : '—'}</p>
          <dl>{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </div>
        <p className="small">Capacity value estimates the labor value of time released. Realized cash savings depend on how that time is used. Costs are modeled assumptions, with no company pricing or performance data.</p>
        {result && <Copy label="Copy scenario" content={['Illustrative scenario • The Cost of Waiting', ...inputs.map(({label, unit}, i) => label + ' — ' + values[i] + ' ' + unit), ...details.map(row => row.join(' — ')), 'Illustrative net value — ' + money.format(result.net), 'Capacity value does not necessarily translate to cash savings.'].join('\n')}/>}
      </div>
    </div>
    <details className="method"><summary>How the estimate works</summary><p>Review hours = requests × minutes ÷ 60. Labor cost = review hours × hourly cost. Hours released = review hours × workload reduction. Gross capacity value = hours released × hourly cost. Net capacity value = gross capacity value − annualized software, implementation and oversight costs.</p></details>
    <div className="assessment" id="assessment" tabIndex={-1}><div><p className="eyebrow">Workflow assessment</p><h2>Where does review time go?</h2><p>Preview the questions a payer operations team could use to validate the scenario.</p></div><button className="primary" onClick={() => dialog.current?.showModal()}>Preview assessment <span aria-hidden="true">↗</span></button></div>
    <dialog ref={dialog} aria-labelledby="assessment-title"><p className="eyebrow">Simulation</p><h2 id="assessment-title">Workflow assessment preview</h2><ol className="assessment-list"><li>Which request types and teams are in scope?</li><li>How much active review time goes to intake, routing, and escalation?</li><li>What could reviewers do with released hours, and how would you measure it?</li></ol><p className="small">This preview requires no submission or contact details.</p><form method="dialog"><button className="primary" autoFocus>Close preview</button></form></dialog>
  </section>
}

const titles = {accounts: 'Account research', studio: 'Campaign studio', pipeline: 'Pipeline simulator'}

function App() {
  const [route, setRoute] = useState(() => location.hash.slice(1))
  const navigated = useRef(false)
  const internal = Object.hasOwn(titles, route)
  useEffect(() => {
    const navigate = () => {
      navigated.current = true
      setRoute(location.hash.slice(1))
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  useEffect(() => {
    if (internal || !route) {
      if (navigated.current) {
        window.scrollTo(0, 0)
        document.querySelector('main')?.focus({preventScroll: true})
      }
      return
    }
    const section = document.getElementById(route)
    section?.scrollIntoView()
    if (navigated.current) section?.focus({preventScroll: true})
  }, [route, internal])
  return <>
    <a className="skip" href="#main" onClick={event => {event.preventDefault(); document.querySelector('main')?.focus()}}>Skip to content</a>
    <header><div className="wrap masthead"><a className="brand" href="#"><span aria-hidden="true">◷</span> The Cost of Waiting</a><nav aria-label="Primary"><a href="#calculator">Calculator</a><a href="#assessment">Assessment</a><a className="internal-link" href="#accounts" aria-current={internal ? 'true' : undefined}>Campaign workspace <span aria-hidden="true">↗</span></a></nav></div></header>
    <main id="main" tabIndex={-1}>
      {internal ? <div className="wrap workspace">
        <p className="eyebrow">Internal campaign workspace</p>
        <h1>{titles[route as keyof typeof titles]}</h1>
        <nav className="tabs" aria-label="Campaign workspace">{Object.entries(titles).map(([key, title]) => <a key={key} href={'#' + key} aria-current={route === key ? 'page' : undefined}>{title}</a>)}</nav>
        <div hidden={route !== 'accounts'}><Accounts/></div><div hidden={route !== 'studio'}><Studio/></div><div hidden={route !== 'pipeline'}><Pipeline/></div>
      </div> : <>
        <section className="hero"><div className="wrap hero-grid">
          <div><p className="eyebrow">Independent portfolio concept</p><h1>The Cost<br/>of <em>Waiting.</em></h1>
          <p className="hero-copy">What is manual prior authorization really costing your health plan?</p>
          <a className="primary light" href="#calculator">Calculate your scenario <span aria-hidden="true">↓</span></a></div>
          <div className="hero-art" aria-hidden="true"><div className="clock"><div className="hand minute"/><div className="hand hour"/><i/></div><div className="art-caption">REVIEW TIME <span>→</span> CAPACITY VALUE</div></div>
        </div></section>
        <Calculator/>
      </>}
    </main>
    <footer><div className="wrap footer"><div><strong>The Cost of Waiting</strong><p>Independent portfolio concept by Elliot Cao. Unaffiliated with ClarityCare.</p></div><a href={internal ? '#' : '#accounts'}>{internal ? 'Back to campaign' : 'Explore campaign workspace'} <span aria-hidden="true">↗</span></a></div></footer>
  </>
}
createRoot(document.getElementById('root')!).render(<App/>)
