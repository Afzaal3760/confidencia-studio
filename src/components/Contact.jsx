import contactPhoto from '../assets/julie-turquoise.jpg'
import './Contact.css'

export default function Contact() {
  return (
    <div className="contact-card reveal" id="contact">
      <div className="contact-head">
        <img className="contact-photo" src={contactPhoto} alt="Julie Singh" />
        <div>
          <h3>Contact Us</h3>
          <p>
            Questions before you book? Reach out directly — or send a consultation request using the form and Julie
            will get back to you.
          </p>
        </div>
      </div>
      <div className="contact-line">
        <span className="contact-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
        </span>
        <div>
          <small>Email</small>
          <a href="mailto:confidenceandcharismacoach@gmail.com">confidenceandcharismacoach@gmail.com</a>
        </div>
      </div>
      <div className="contact-line">
        <span className="contact-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z" /></svg>
        </span>
        <div>
          <small>Phone</small>
          <a href="tel:+16394804330">+1 639 480 4330</a>
        </div>
      </div>
      <div className="socials">
        <small>Follow Along</small>
        <div className="social-row">
          <a className="social-btn ig" href="#contact" aria-label="Instagram (link to be added)" title="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" /></svg></a>
          <a className="social-btn fb" href="#contact" aria-label="Facebook (link to be added)" title="Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21.5v-7.2h2.42l.36-2.8H13.5V9.71c0-.81.23-1.36 1.39-1.36h1.48V5.85c-.26-.03-1.14-.11-2.16-.11-2.14 0-3.6 1.3-3.6 3.7v2.06H8.18v2.8h2.43v7.2h2.89z" /></svg></a>
          <a className="social-btn in" href="#contact" aria-label="LinkedIn (link to be added)" title="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.09h4.56V23H.22V8.09zM8.34 8.09h4.37v2.04h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7v8.24h-4.55v-7.3c0-1.74-.03-3.99-2.43-3.99-2.44 0-2.81 1.9-2.81 3.86V23H8.34V8.09z" /></svg></a>
          <span className="social-note">Social links — to be added</span>
        </div>
      </div>
    </div>
  )
}
