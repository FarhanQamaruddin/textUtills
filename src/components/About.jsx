import { useState } from 'react'
import { Link } from 'react-router-dom'

const features = [
  {
    icon: '📊',
    title: 'Live text analytics',
    body: 'Words, characters, sentences, paragraphs, and reading or speaking time update as you type.',
  },
  {
    icon: '🔠',
    title: 'Smart case conversion',
    body: 'Switch between UPPERCASE, lowercase, Title Case, and Sentence case in a single click.',
  },
  {
    icon: '🧹',
    title: 'Clean-up toolkit',
    body: 'Remove extra spaces, join lines, sort alphabetically, drop duplicates, or strip punctuation.',
  },
  {
    icon: '🔍',
    title: 'Find & replace',
    body: 'Search for any word or phrase, see the match count, and replace everything at once.',
  },
]

const steps = [
  { title: 'Paste your text', body: 'Type directly in the editor or paste from any document or website.' },
  { title: 'Pick a tool', body: 'Use transforms, clean-up actions, or find and replace to shape your text.' },
  { title: 'Copy or download', body: 'Copy the result to your clipboard or save it as a .txt file.' },
]

const faqs = [
  {
    q: 'Is TextUtils free to use?',
    a: 'Yes. There are no sign-ups, subscriptions, or hidden charges. Every tool is available to everyone.',
  },
  {
    q: 'Is my text stored or uploaded anywhere?',
    a: 'No. All processing happens inside your browser. Your text never leaves your device, and nothing is saved when you close the page.',
  },
  {
    q: 'Which browsers does it support?',
    a: 'Any modern browser, including Chrome, Firefox, Safari, and Edge, on desktop, tablet, and mobile.',
  },
  {
    q: 'How is reading time calculated?',
    a: 'Reading time assumes about 200 words per minute, and speaking time assumes about 130 words per minute.',
  },
]

export default function About() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section>
      <div className="card about-hero">
        <p className="eyebrow">About TextUtils</p>
        <h1>Write faster. Check smarter.</h1>
        <p className="muted lead">
          TextUtils is a simple toolkit for writers, students, and developers who need to clean,
          format, and measure text quickly, without any setup.
        </p>
        <div className="chip-row">
          <span className="chip"><span className="chip-dot" />Free forever</span>
          <span className="chip"><span className="chip-dot" />No sign-up</span>
          <span className="chip"><span className="chip-dot" />Private by design</span>
        </div>
      </div>

      <h2 className="section-title">What you can do</h2>
      <div className="feature-grid">
        {features.map((f) => (
          <div key={f.title} className="feature-card">
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </div>
        ))}
      </div>

      <h2 className="section-title">How it works</h2>
      <div className="steps">
        {steps.map((s, i) => (
          <div key={s.title} className="step">
            <div className="step-num">{i + 1}</div>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </div>
        ))}
      </div>

      <h2 className="section-title">Frequently asked questions</h2>
      <div>
        {faqs.map((item, i) => {
          const isOpen = openIndex === i
          return (
            <div key={item.q} className={`acc-item ${isOpen ? 'open' : ''}`}>
              <button
                className="acc-head"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
              >
                {item.q}
                <span className="chev">▾</span>
              </button>
              {isOpen && <div className="acc-body">{item.a}</div>}
            </div>
          )
        })}
      </div>

      <div className="card cta-card">
        <div>
          <h2>Ready to try it?</h2>
          <p>Open the toolkit and start transforming your text.</p>
        </div>
        <Link className="btn" to="/">Open TextUtils</Link>
      </div>
    </section>
  )
}
