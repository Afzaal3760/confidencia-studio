import './BeginToday.css'

export default function BeginToday() {
  return (
    <section className="closing" aria-label="Take the first step">
      <div className="wrap" style={{ paddingTop: '5.5rem' }}>
        <div className="closing-band reveal">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Begin Today
          </span>
          <h2>
            One conversation can change <em>everything.</em>
          </h2>
          <p>Take the first step today — your future self will thank you!</p>
          <a className="btn" href="#book">
            Book a Consultation
          </a>
        </div>
      </div>
    </section>
  )
}
