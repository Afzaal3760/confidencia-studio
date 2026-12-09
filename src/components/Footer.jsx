import emblem from '../assets/logo-emblem.png'
import './Footer.css'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <a className="brand" href="#top" aria-label="The Confidencia Studio — back to top">
              <img className="foot-logo" src={emblem} alt="The Confidencia Studio emblem" />
            </a>
            <p className="foot-tag">
              Confidence and charisma coaching with Julie Singh — ignite the spark within you.
            </p>
            <div className="social-row">
              <a className="social-btn ig" href="#contact" aria-label="Instagram (link to be added)" title="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" /></svg></a>
              <a className="social-btn fb" href="#contact" aria-label="Facebook (link to be added)" title="Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21.5v-7.2h2.42l.36-2.8H13.5V9.71c0-.81.23-1.36 1.39-1.36h1.48V5.85c-.26-.03-1.14-.11-2.16-.11-2.14 0-3.6 1.3-3.6 3.7v2.06H8.18v2.8h2.43v7.2h2.89z" /></svg></a>
              <a className="social-btn in" href="#contact" aria-label="LinkedIn (link to be added)" title="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.09h4.56V23H.22V8.09zM8.34 8.09h4.37v2.04h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7v8.24h-4.55v-7.3c0-1.74-.03-3.99-2.43-3.99-2.44 0-2.81 1.9-2.81 3.86V23H8.34V8.09z" /></svg></a>
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <nav aria-label="Footer navigation">
              <a href="#about">About the Coach</a>
              <a href="#services">Services</a>
              <a href="#programs">Programs</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#book">Book a Consultation</a>
            </nav>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <div className="foot-contact">
              <a href="mailto:confidenceandcharismacoach@gmail.com">confidenceandcharismacoach@gmail.com</a>
              <a href="tel:+16394804330">+1 639 480 4330</a>
              <span>One-to-one coaching for young adults &amp; women</span>
            </div>
          </div>
        </div>
        <div className="foot-note">
          <span>The Confidencia Studio — Confidence &amp; Charisma Coaching</span>
          <span>Redesign concept: program &amp; social details to be confirmed with the client.</span>
        </div>
      </div>
    </footer>
  )
}
