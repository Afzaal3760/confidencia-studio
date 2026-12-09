import { useMemo, useState } from 'react'
import './BookingForm.css'

const SERVICE_OPTIONS = [
  'General consultation',
  'Dare to Grow ~ Life Outside the Comfort Zone',
  'Job Readiness and Mastering Interview Skills',
  'Leading a Purpose-Driven and Meaningful Life',
]

const SLOTS = ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM', '7:00 PM']

export default function BookingForm({ service, onServiceChange }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [slot, setSlot] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [summary, setSummary] = useState('')
  const [mailtoHref, setMailtoHref] = useState('mailto:confidenceandcharismacoach@gmail.com')
  const [copied, setCopied] = useState(false)

  /* Date: not in the past */
  const todayIso = useMemo(() => {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }, [])

  const fallbackCopy = (done) => {
    const ta = document.createElement('textarea')
    ta.value = summary
    document.body.appendChild(ta)
    ta.select()
    try {
      document.execCommand('copy')
      done()
    } catch {
      /* ignore */
    }
    document.body.removeChild(ta)
  }

  const handleCopy = () => {
    const done = () => setCopied(true)
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).then(done).catch(() => fallbackCopy(done))
    } else {
      fallbackCopy(done)
    }
  }

  /* Booking form -> summary + mailto / copy (no fake submit) */
  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    if (!trimmedName || !trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please add your name and a valid email address so Julie can reply to you.')
      setSummary('')
      return
    }
    setError('')

    let dateText = 'Flexible'
    if (date) {
      const d = new Date(`${date}T00:00:00`)
      dateText = d.toLocaleDateString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    }

    const lines = [
      'Hello Julie,',
      '',
      'I would like to book a consultation with The Confidencia Studio.',
      '',
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
    ]
    if (phone.trim()) lines.push(`Phone: ${phone.trim()}`)
    lines.push(`Interested in: ${service}`)
    lines.push(`Preferred date: ${dateText}`)
    lines.push(`Preferred time: ${slot || 'Flexible'}`)
    if (message.trim()) {
      lines.push('', 'Message:', message.trim())
    }
    lines.push('', 'Thank you!')

    const body = lines.join('\n')
    setSummary(body)
    setMailtoHref(
      `mailto:confidenceandcharismacoach@gmail.com?subject=${encodeURIComponent(
        `Consultation Request — ${trimmedName}`,
      )}&body=${encodeURIComponent(body)}`,
    )
    setCopied(false)
    document.getElementById('summary')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  return (
    <form className="booking reveal" id="bookingForm" noValidate onSubmit={handleSubmit}>
      <h3>Consultation Request</h3>
      <p className="form-sub">Tell us a little about yourself and what you would like to work on.</p>
      <div className="field-row">
        <div className="field">
          <label htmlFor="fName">Your name *</label>
          <input
            type="text"
            id="fName"
            name="name"
            autoComplete="name"
            placeholder="Full name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="fEmail">Email *</label>
          <input
            type="email"
            id="fEmail"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="fPhone">Phone (optional)</label>
          <input
            type="tel"
            id="fPhone"
            name="phone"
            autoComplete="tel"
            placeholder="+1 ..."
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="fService">I&rsquo;m interested in</label>
          <select id="fService" name="service" value={service} onChange={(e) => onServiceChange(e.target.value)}>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="fDate">Preferred date</label>
        <input
          type="date"
          id="fDate"
          name="date"
          min={todayIso}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
      <div className="field">
        <label id="slotLabel">Preferred time</label>
        <div className="slots" role="group" aria-labelledby="slotLabel" id="slotGroup">
          {SLOTS.map((s) => (
            <button
              key={s}
              type="button"
              className="slot"
              aria-pressed={slot === s}
              onClick={() => setSlot((cur) => (cur === s ? '' : s))}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="field">
        <label htmlFor="fMsg">Your message</label>
        <textarea
          id="fMsg"
          name="message"
          placeholder="What would you like to work on?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
      </div>
      <p className={`error${error ? ' show' : ''}`} id="formError" role="alert">
        {error}
      </p>
      <div className="form-actions">
        <button type="submit" className="btn grad">
          Prepare My Request
        </button>
      </div>
      <p className="form-note">
        This prepares your request so you can send it by email in one tap — nothing is sent until you press send in
        your email app.
      </p>
      <div className={`summary${summary ? ' show' : ''}`} id="summary" aria-live="polite">
        <h4>Your consultation request</h4>
        <pre id="summaryText">{summary}</pre>
        <div className="form-actions" style={{ marginTop: 0 }}>
          <a className="btn small" id="mailtoBtn" href={mailtoHref}>
            Send by Email
          </a>
          <button type="button" className="btn small ghost" id="copyBtn" onClick={handleCopy}>
            {copied ? 'Copied ✓' : 'Copy Request'}
          </button>
        </div>
      </div>
    </form>
  )
}
