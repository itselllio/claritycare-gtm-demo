import { useState } from 'react'

export function download(name: string, content: string, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([content], {type}))
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function Copy({ content, label = 'Copy text' }: {content: string; label?: string}) {
  const [status, setStatus] = useState('')
  return <div className="copy"><button className="secondary" onClick={async () => {
    try {
      await navigator.clipboard.writeText(content)
      setStatus('Copied.')
    } catch {
      download('copy.txt', content)
      setStatus('Clipboard unavailable. Text downloaded.')
    }
  }}>{label}</button><span role="status">{status}</span></div>
}

