import programs from '../data/programs.js'
import './Programs.css'

const FIELDS = ['Format', 'Duration', 'Investment']

export default function Programs() {
  return (
    <section id="programs">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-num">03</span>
          <h2>
            Coaching <em>Programs</em>
          </h2>
          <span className="rule"></span>
        </div>
        <p className="sec-sub reveal">
          Program details are being finalised with the client. The cards below show the intended layout — titles,
          format, duration, and pricing will be added once confirmed.
        </p>
        <div className="program-grid">
          {programs.map((program) => (
            <article
              className={`program-card reveal${program.featured ? ' featured' : ''}`}
              key={program.id}
            >
              <span className="ph-tag">{program.tag}</span>
              <h3>{program.title}</h3>
              <p>{program.description}</p>
              <ul className="program-fields">
                {FIELDS.map((field) => (
                  <li key={field}>
                    <span>{field}</span>
                    <span>To be confirmed</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
