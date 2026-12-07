export const inputs = [
  { label: 'Annual prior authorization requests', unit: 'requests / year', initial: 100000 },
  { label: 'Average manual review time', unit: 'minutes / request', initial: 25 },
  { label: 'Loaded hourly labor cost', unit: 'USD / hour', initial: 65 },
  { label: 'Assumed workload reduction', unit: '%', initial: 40 },
  { label: 'Annualized implementation and operating costs', unit: 'USD / year', initial: 250000 },
]
export const defaults = () => inputs.map(({ initial }) => String(initial))
export function model(values: string[]) {
  if (values.length !== inputs.length || values.some(value => !value.trim())) return null
  const [volume, minutes, cost, reduction, annual] = values.map(Number)
  if (!Number.isSafeInteger(volume) || [volume, minutes, cost, reduction, annual].some(value => !Number.isFinite(value) || value < 0) || reduction > 100) return null
  const hours = volume * (minutes / 60)
  const labor = hours * cost
  const released = hours * (reduction / 100)
  const gross = released * cost
  const net = gross - annual
  if (![hours, labor, released, gross, net].every(Number.isFinite)) return null
  return { hours, labor, released, gross, net }
}
export const funnel = ['Target accounts', 'Contacted accounts', 'Positive replies', 'Qualified meetings', 'Sales opportunities']
export function stages(values: string[]) {
  const counts = values.map(Number)
  return values.length === funnel.length && values.every(value => value.trim()) &&
    counts.every((count, index) => Number.isSafeInteger(count) && count >= 0 && (index === 0 || count <= counts[index - 1])) ? counts : null
}
export const rate = (top: number, base: number) => base ? (top / base * 100).toFixed(1) + '%' : '—'
