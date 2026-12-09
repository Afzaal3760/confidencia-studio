import heroPhoto from '../assets/julie-singh-hero.jpg'
import './Hero.css'

export default function Hero() {
  return (
    <div className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1>Julie Singh</h1>
          <p className="studio-line">The Confidencia Studio</p>
          <p className="lead">Confidence and charisma coaching</p>
          <div className="hero-ctas">
            <a className="btn hero-book" href="#book">
              Book a Consultation
            </a>
          </div>
        </div>
        <div className="photo-arch">
          <div className="arch-ring" aria-hidden="true"></div>
          <div className="frame">
            <img className="hero-photo" src={heroPhoto} alt="Julie Singh, confidence and charisma coach" />
          </div>
          <div className="hero-badge">
            <div className="b1">&ldquo;Ignite the spark within you.&rdquo;</div>
            <div className="b2">The Confidencia Studio</div>
          </div>
        </div>
      </div>
    </div>
  )
}
