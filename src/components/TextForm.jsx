import { useState, useMemo } from 'react'
import PropTypes from 'prop-types'

const SAMPLE = `TextUtils helps you clean, format and analyze text in seconds.
Paste your draft here, then try the case tools, the find and replace box, or the keyword list.

Everything runs right in your browser, so your text stays private.`

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'of', 'to', 'in', 'on', 'for', 'with',
  'is', 'are', 'was', 'were', 'it', 'this', 'that', 'as', 'at', 'by', 'be', 'from',
])

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const formatTime = (minutes) => {
  const seconds = Math.round(minutes * 60)
  if (seconds === 0) return '0 sec'
  if (seconds < 60) return `${seconds} sec`
  return `${Math.floor(seconds / 60)} min ${seconds % 60} sec`
}

const Stat = ({ label, value }) => (
  <div className="stat">
    <span className="stat-value">{value}</span>
    <span className="stat-label">{label}</span>
  </div>
)

Stat.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
}

const TextForm = ({ heading, showAlert }) => {
  const [text, setText] = useState('')
  const [history, setHistory] = useState([])
  const [findText, setFindText] = useState('')
  const [replaceText, setReplaceText] = useState('')
  const [caseSensitive, setCaseSensitive] = useState(false)

  // Every change goes through here so Undo can restore the previous text
  const applyText = (newText, message) => {
    setHistory((h) => [...h.slice(-49), text])
    setText(newText)
    if (message) showAlert(message, 'success')
  }

  const stats = useMemo(() => {
    const trimmed = text.trim()
    const words = trimmed ? trimmed.split(/\s+/).length : 0
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim()).length : 0
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim()).length : 0
    return {
      words,
      chars: text.length,
      charsNoSpace: text.replace(/\s/g, '').length,
      sentences,
      paragraphs,
      readTime: formatTime(words / 200),
      speakTime: formatTime(words / 130),
    }
  }, [text])

  const topWords = useMemo(() => {
    const counts = {}
    const words = text.toLowerCase().match(/[\p{L}\p{N}']+/gu) || []
    words.forEach((w) => {
      if (w.length > 1 && !STOP_WORDS.has(w)) counts[w] = (counts[w] || 0) + 1
    })
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5)
  }, [text])

  const matchCount = useMemo(() => {
    if (!findText) return 0
    const re = new RegExp(escapeRegex(findText), caseSensitive ? 'g' : 'gi')
    return (text.match(re) || []).length
  }, [text, findText, caseSensitive])

  // Case tools
  const handleUpper = () => applyText(text.toUpperCase(), 'Converted to UPPERCASE')
  const handleLower = () => applyText(text.toLowerCase(), 'Converted to lowercase')
  const handleTitle = () =>
    applyText(
      text.toLowerCase().replace(/(^|\s)(\p{L})/gu, (m, s, c) => s + c.toUpperCase()),
      'Converted to Title Case'
    )
  const handleSentence = () =>
    applyText(
      text.toLowerCase().replace(/(^|[.!?]\s+)(\p{L})/gu, (m, p, c) => p + c.toUpperCase()),
      'Converted to Sentence case'
    )
  const handleCapitalFirst = () =>
    applyText(text.charAt(0).toUpperCase() + text.slice(1), 'First letter capitalized')

  // Clean-up tools
  const handleReverse = () => applyText(Array.from(text).reverse().join(''), 'Text reversed')
  const handleExtraSpaces = () =>
    applyText(
      text.replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim(),
      'Extra spaces removed'
    )
  const handleJoinLines = () =>
    applyText(text.replace(/\s*\n+\s*/g, ' ').trim(), 'Line breaks removed')
  const handleSortLines = () =>
    applyText(
      text.split('\n').sort((a, b) => a.localeCompare(b)).join('\n'),
      'Lines sorted A to Z'
    )
  const handleDedupe = () =>
    applyText([...new Set(text.split('\n'))].join('\n'), 'Duplicate lines removed')
  const handleStripPunct = () =>
    applyText(text.replace(/[^\p{L}\p{N}\s]/gu, ''), 'Punctuation removed')

  // Find & replace
  const handleReplace = () => {
    if (!findText) {
      showAlert('Type something in the Find box first', 'warning')
      return
    }
    if (matchCount === 0) {
      showAlert('No matches found', 'warning')
      return
    }
    const re = new RegExp(escapeRegex(findText), caseSensitive ? 'g' : 'gi')
    applyText(
      text.replace(re, replaceText),
      `Replaced ${matchCount} occurrence${matchCount > 1 ? 's' : ''}`
    )
  }

  // Actions
  const handleUndo = () => {
    if (history.length === 0) {
      showAlert('Nothing to undo', 'warning')
      return
    }
    setText(history[history.length - 1])
    setHistory((h) => h.slice(0, -1))
    showAlert('Undone', 'success')
  }

  const handleCopy = async () => {
    if (!text) {
      showAlert('Nothing to copy', 'warning')
      return
    }
    try {
      await navigator.clipboard.writeText(text)
      showAlert('Text copied to clipboard', 'success')
    } catch {
      showAlert('Copy failed. Please copy manually.', 'warning')
    }
  }

  const handleDownload = () => {
    if (!text) {
      showAlert('Nothing to download', 'warning')
      return
    }
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'textutils-output.txt'
    a.click()
    URL.revokeObjectURL(url)
    showAlert('Downloaded as .txt', 'success')
  }

  const handleClear = () => {
    if (!text) {
      showAlert('Editor is already empty', 'warning')
      return
    }
    applyText('', 'Text cleared')
  }

  const handleSample = () => applyText(SAMPLE, 'Sample text loaded')

  const hasText = text.trim().length > 0

  return (
    <div>
      <section className="card hero-card">
        <p className="eyebrow">Text toolkit</p>
        <h1>{heading}</h1>
        <p className="muted">Paste or type your text below. Stats update as you type.</p>
      </section>

      <section className="card">
        <div className="editor-head">
          <label htmlFor="text" className="field-label">Your text</label>
          <button className="btn btn-ghost btn-sm" onClick={handleSample}>Load sample</button>
        </div>
        <textarea
          id="text"
          className="editor"
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste something here..."
        />
        <div className="stats-grid">
          <Stat label="Words" value={stats.words} />
          <Stat label="Characters" value={stats.chars} />
          <Stat label="No spaces" value={stats.charsNoSpace} />
          <Stat label="Sentences" value={stats.sentences} />
          <Stat label="Paragraphs" value={stats.paragraphs} />
          <Stat label="Read time" value={stats.readTime} />
          <Stat label="Speak time" value={stats.speakTime} />
        </div>
      </section>

      <section className="card">
        <h2>Transform</h2>

        <div className="group-label">Case</div>
        <div className="btn-row">
          <button className="btn" onClick={handleUpper}>UPPERCASE</button>
          <button className="btn" onClick={handleLower}>lowercase</button>
          <button className="btn" onClick={handleTitle}>Title Case</button>
          <button className="btn" onClick={handleSentence}>Sentence case</button>
          <button className="btn" onClick={handleCapitalFirst}>Capitalize first</button>
        </div>

        <div className="group-label">Clean up</div>
        <div className="btn-row">
          <button className="btn" onClick={handleExtraSpaces}>Remove extra spaces</button>
          <button className="btn" onClick={handleJoinLines}>Join lines</button>
          <button className="btn" onClick={handleSortLines}>Sort lines</button>
          <button className="btn" onClick={handleDedupe}>Remove duplicate lines</button>
          <button className="btn" onClick={handleStripPunct}>Remove punctuation</button>
          <button className="btn" onClick={handleReverse}>Reverse</button>
        </div>

        <div className="group-label">Actions</div>
        <div className="btn-row">
          <button className="btn" onClick={handleUndo} disabled={history.length === 0}>Undo</button>
          <button className="btn" onClick={handleCopy} disabled={!hasText}>Copy</button>
          <button className="btn" onClick={handleDownload} disabled={!hasText}>Download .txt</button>
          <button className="btn btn-danger" onClick={handleClear} disabled={!hasText}>Clear</button>
        </div>
      </section>

      <section className="card">
        <h2>Find &amp; replace</h2>
        <div className="fr-grid" style={{ marginTop: 12 }}>
          <input
            className="input"
            placeholder="Find"
            value={findText}
            onChange={(e) => setFindText(e.target.value)}
          />
          <input
            className="input"
            placeholder="Replace with"
            value={replaceText}
            onChange={(e) => setReplaceText(e.target.value)}
          />
        </div>
        <div className="fr-foot">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <label className="check">
              <input
                type="checkbox"
                checked={caseSensitive}
                onChange={(e) => setCaseSensitive(e.target.checked)}
              />
              Match case
            </label>
            <span className="badge">{matchCount} match{matchCount === 1 ? '' : 'es'}</span>
          </div>
          <button className="btn btn-primary btn-sm" onClick={handleReplace}>Replace all</button>
        </div>
      </section>

      <div className="two-col">
        <section className="card">
          <h2>Top keywords</h2>
          {topWords.length > 0 ? (
            <ul className="keywords" style={{ marginTop: 12 }}>
              {topWords.map(([word, count]) => (
                <li key={word}>
                  <span>{word}</span>
                  <b>{count}</b>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Keywords will appear here once you add text.</p>
          )}
        </section>

        <section className="card">
          <h2>Preview</h2>
          <div className="preview" style={{ marginTop: 12 }}>
            {hasText ? text : <span className="muted">Nothing to preview yet.</span>}
          </div>
        </section>
      </div>
    </div>
  )
}

TextForm.propTypes = {
  heading: PropTypes.string.isRequired,
  showAlert: PropTypes.func.isRequired,
}

export default TextForm
