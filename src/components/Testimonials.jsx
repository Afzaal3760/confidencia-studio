import testimonials from '../data/testimonials.js'
import './Testimonials.css'

function QuoteCard({ t, hidden }) {
  return (
    <figure className="quote-card" aria-hidden={hidden || undefined}>
      <div className="quote-top">
        <span className="quote-mark" aria-hidden="true">
          &ldquo;
        </span>
        <span className="stars" aria-label="Rated 5 out of 5">
          ★★★★★
        </span>
      </div>
      <blockquote>{t.quote}</blockquote>
      <figcaption className="quote-person">
        <span className="avatar" aria-hidden="true">
          {t.initials}
        </span>
        <span className="quote-meta">
          <strong>{t.name}</strong>
          <span>{t.role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-num">04</span>
          <h2>
            What Clients <em>Say</em>
          </h2>
          <span className="rule"></span>
        </div>
        <p className="sec-sub reveal">Real words from people who chose to grow — hover to pause and read.</p>
        <div className="quote-viewport" id="quoteViewport">
          <div className="quote-track" id="quoteTrack">
            {testimonials.map((t) => (
              <QuoteCard key={t.name} t={t} />
            ))}
            {testimonials.map((t) => (
              <QuoteCard key={`${t.name}-dup`} t={t} hidden />
            ))}
          </div>
        </div>
        <p className="quote-hint">Hover to pause</p>
      </div>
    </section>
  )
}
