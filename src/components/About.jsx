import aboutPhoto from '../assets/julie-about.jpg'
import './About.css'

const FOR_YOU = [
  'You are a young adult ready to step into the world with more confidence.',
  'You are a woman reclaiming your voice and your place in the room.',
  'You hold back in interviews, meetings, or social settings — and want that to change.',
  'You are ready to elevate your self-belief and live with more purpose.',
]

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-num">01</span>
          <h2>
            About the <em>Coach</em>
          </h2>
          <span className="rule"></span>
        </div>
        <div className="about-grid">
          <figure className="about-photo reveal">
            <img src={aboutPhoto} alt="Julie Singh, confidence and charisma coach" />
            <figcaption>Julie Singh — your coach</figcaption>
          </figure>
          <div className="reveal">
            <p className="about-statement">
              Confidence is not something you are born with — it is something you{' '}
              <em>build, practise, and own.</em>
            </p>
            <p>
              The Confidencia Studio was created for young adults finding their footing, for women reclaiming their
              voice, and for anyone ready to elevate their self-belief. Whether you are preparing for an interview,
              stepping outside your comfort zone, or searching for a more meaningful direction in life, this is a
              supportive space to grow — at your pace, in your way.
            </p>
            <p>
              Through honest conversation and practical coaching, Julie helps you turn self-doubt into self-trust, so
              you can show up fully — in your career, your relationships, and your life.
            </p>
            <div className="signature">
              Julie Singh
              <small>Confidence &amp; Charisma Coach</small>
            </div>
          </div>
          <aside className="for-you reveal">
            <h3>This space is for you if&hellip;</h3>
            <ul>
              {FOR_YOU.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
