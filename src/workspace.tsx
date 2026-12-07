import { useState } from 'react'
import { funnel, rate, stages } from './model'
import { Copy, download } from './controls'
import accounts from './accounts.json'

export function Accounts() {
  return <><p className="lead">Five research candidates. Public sources establish segment fit. Workflow needs, buyer ownership, request volume, and commercial fit are research pending.</p><div className="cards">{accounts.map(account => <article className="panel" key={account.name}>
    <p className="eyebrow">{account.segment}</p><h3>{account.name}</h3><p>{account.evidence}</p><p className="small">{account.date} · Reviewed Dec 7, 2026</p><a href={account.url}>Official source <span aria-hidden="true">↗</span></a>
    <p><strong>Hypothesis.</strong> {account.hypothesis}</p><p><strong>Possible buyer.</strong> {account.persona}</p><p><strong>Next research step.</strong> {account.next}</p>
  </article>)}</div><p className="small">Regulatory research reference for checking scope by payer and workflow. <a className="source" href="https://www.cms.gov/initiatives/burden-reduction/overview/interoperability/policies-regulations/cms-interoperability-prior-authorization-final-rule-cms-0057-f">CMS final rule and resources</a></p></>
}

const assets = [
  { title: 'Executive brief', meta: 'PDF-style brief or approved direct mail · Payer operations and finance · CTA: workflow assessment · Measure qualified meetings per account',
    sections: [
      ['Page 1 · The baseline', 'How much reviewer time goes into manual prior authorization? Start with one request category. Use aggregate annual requests and active handling time to estimate annual review hours. Multiply those hours by loaded hourly labor cost. Ask the workflow owner where intake, routing and escalation take time.'],
      ['Page 2 · The decision', 'Estimate a range of workload reduction assumptions and subtract annualized software, implementation and oversight costs. Identify where released hours could go, then agree on a way to measure that use. Bring one workflow and five aggregate inputs to a short assessment to test whether a pilot is worth scoping.']
    ] },
  { title: 'Founder LinkedIn samples', meta: 'LinkedIn · Utilization management and payer executives · Measure qualified conversations attributed to each post',
    sections: [
      ['Post 1 · The cost lens', 'What does one manual prior authorization review cost your plan? Start with time per request and loaded labor cost, then check which work you can actually change. Try the calculator with one workflow’s aggregate numbers.'],
      ['Post 2 · The capacity lens', 'If reviewers got five hours back next week, what would you ask them to do with it? Pick the outcome before modeling the change. Bring one recurring review bottleneck to a workflow assessment.'],
      ['Post 3 · The scope lens', 'Before modeling any efficiency gain, sit down with the people who route requests. Where does active reviewer time start? Where does it end? Use the assessment questions to define a baseline your team can measure consistently.']
    ] },
  { title: 'Conference executive breakfast', meta: 'Conference roundtable · Utilization management and payer ops leaders · CTA: follow-up assessment · Measure bookings, attendance and qualified meetings',
    sections: [
      ['Before · Pre-book', 'Choose a conference after checking audience fit. Review event rules, each employer’s gift and hospitality policy, and applicable compliance requirements before booking, inviting or sending any material. Offer a brief agenda and a follow-up option.'],
      ['During · Compare workflows', 'Run a 30-minute discussion. Spend five minutes on scope, 15 on intake and review handoffs, and 10 on which aggregate measures attendees would use to validate an improvement. Use hypothetical examples and keep discussion at the workflow level.'],
      ['After · Follow up', 'In a real campaign, follow up within two business days with the agreed workflow question and a specific assessment agenda. Record positive replies, qualified meetings and opportunities by account.']
    ] },
  { title: 'Evidence-led outreach', meta: 'Draft email · Priority Health utilization management operations persona · CTA: short assessment · Measure positive replies and qualified meetings per contacted account',
    sections: [
      ['Draft · One line of business', 'Priority Health’s public service-area page lists several lines of business. For a workflow assessment, I’d start with a single Michigan Medicare Advantage request category and estimate manual review time using aggregate inputs. Would a short working session to choose the category and define the baseline be useful?'],
      ['Experiment · One variable at a time', 'Compare labor cost with reviewer capacity using the same calculator CTA. Then compare calculator and meeting CTAs using the same message. Match accounts by segment, keep cadence fixed, assign at account level, and record replies and meetings for the same observation window. Use counts and denominators when comparing small samples.']
    ] },
]

export function Studio() {
  return <><p className="lead">Proposed campaign samples for review. All outreach and distribution are simulated.</p>{assets.map(asset => <article key={asset.title} className="panel asset"><h3>{asset.title}</h3><p className="small">{asset.meta}</p>{asset.sections.map(([title, body]) => <section key={title}><h4>{title}</h4><p>{body}</p></section>)}<Copy content={[asset.title, asset.meta, ...asset.sections.map(section => section.join('\n'))].join('\n\n')}/></article>)}</>
}

const experiments = [
  { label:'A · Labor cost', cta:'Calculator CTA', seed:['20','16','5','3','1'] },
  { label:'B · Reviewer capacity', cta:'Calculator CTA', seed:['20','16','6','4','2'] },
  { label:'C · Reviewer capacity', cta:'Meeting CTA', seed:['20','16','4','3','1'] },
]
const metrics = (counts: number[]) => [
  ['Contact rate', rate(counts[1], counts[0])],
  ['Positive replies / contacted', rate(counts[2], counts[1])],
  ['Qualified meetings / contacted', rate(counts[3], counts[1])],
  ['Opportunities / qualified meetings', rate(counts[4], counts[3])]
]
const seeds = () => experiments.map(({seed}) => [...seed])

export function Pipeline() {
  const [trials, setTrials] = useState(seeds)
  const counts = trials.map(stages)
  const exportRows = () => {
    const rows = [['Data type','Experiment','CTA',...funnel,...metrics([0,0,0,0,0]).map(([label]) => label)], ...counts.map((row, index) => ['Simulated',experiments[index].label,experiments[index].cta,...(row ?? []),...metrics(row ?? []).map(([, value]) => value === '—' ? '' : value)])]
    download('simulated-pipeline.csv', rows.map(row => row.map(value => '"' + String(value).replaceAll('"','""') + '"').join(',')).join('\r\n'), 'text/csv;charset=utf-8')
  }
  return <><p className="lead">Edit hypothetical counts for three matched cohorts. A and B compare message framing. B and C compare the CTA. Count each account once per stage. A qualified meeting is a relevant buyer with a plausible workflow need who agrees to a substantive discussion.</p>
    <div className="cards lg:grid-cols-3">{experiments.map(({label, cta}, trial) => <article className="panel" key={label}><p className="eyebrow">Simulated · {cta}</p><h3>{label}</h3><div className="fields">{funnel.map((stage, step) => <label key={stage}>{stage}<input type="number" min="0" step="1" value={trials[trial][step]} aria-describedby={'trial-error-' + trial} onChange={event => setTrials(trials.map((row, i) => i === trial ? row.map((value, j) => j === step ? event.target.value : value) : row))}/></label>)}</div><p className="error" id={'trial-error-' + trial} role="status">{counts[trial] ? '' : 'Enter nonnegative whole counts. Each stage must be at or below the previous stage.'}</p><dl className="metrics" aria-live="polite">{counts[trial] && metrics(counts[trial]!).map(([metric,value]) => <div key={metric}><dt>{metric}</dt><dd>{value}</dd></div>)}</dl></article>)}</div>
    <p className="small">A dash indicates that the rate has a zero denominator. Edits are kept while viewing the workspace and reset on reload or return to the public campaign.</p>
    <div className="copy"><button className="primary disabled:opacity-50" disabled={counts.some(row => !row)} onClick={exportRows}>Export simulation CSV</button><button className="secondary" onClick={() => setTrials(seeds())}>Reset simulation</button></div>
  </>
}
