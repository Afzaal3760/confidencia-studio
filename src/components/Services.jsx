import services from '../data/services.js'
import './Services.css'

export default function Services({ onBookFocus }) {
  return (
    <section id="services">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="sec-num">02</span>
          <h2>
            Services <em>Offered</em>
          </h2>
          <span className="rule"></span>
        </div>
        <p className="sec-sub reveal">
          Three coaching focuses, one goal: helping you become the most confident, charismatic version of yourself.
          Choose a focus below to start your booking.
        </p>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card reveal" key={service.id}>
              <div className="service-oval">
                <div className="oval-clip">
                  <img src={service.image} alt={service.imageAlt} />
                </div>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button
                className="service-link book-focus"
                data-service={service.serviceValue}
                aria-label={service.ariaLabel}
                onClick={() => onBookFocus(service.serviceValue)}
              >
                Book this focus <span aria-hidden="true">&rarr;</span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
