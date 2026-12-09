import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import emblem from './assets/logo-emblem.png'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Programs from './components/Programs.jsx'
import Testimonials from './components/Testimonials.jsx'
import BeginToday from './components/BeginToday.jsx'
import Contact from './components/Contact.jsx'
import BookingForm from './components/BookingForm.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [selectedService, setSelectedService] = useState('General consultation')
  const loaderRef = useRef(null)
  const logoRef = useRef(null)
  const shineRef = useRef(null)
  const ringRef = useRef(null)
  const progressRef = useRef(null)
  const taglineRef = useRef(null)

  useEffect(() => {
    const loader = loaderRef.current
    if (!loader) return

    const startedAt = Date.now()
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let appReady = document.readyState === 'complete'
    let introComplete = prefersReducedMotion
    let minimumDurationComplete = false
    let exitTween
    let introTimeline
    let ringTween

    const exitWhenReady = () => {
      if (!appReady || !introComplete || !minimumDurationComplete || exitTween) return
      exitTween = gsap.to(loader, {
        autoAlpha: 0,
        duration: prefersReducedMotion ? 0 : 0.7,
        ease: 'power2.inOut',
        onComplete: () => gsap.set(loader, { pointerEvents: 'none' }),
      })
    }

    const handleAppReady = () => {
      appReady = true
      exitWhenReady()
    }

    if (prefersReducedMotion) {
      gsap.set(logoRef.current, { autoAlpha: 1, filter: 'none', scale: 1 })
      gsap.set(shineRef.current, { autoAlpha: 0 })
      gsap.set(progressRef.current, { scaleX: 1 })
      gsap.set(taglineRef.current, { autoAlpha: 1, y: 0 })
      gsap.set(ringRef.current, { rotation: 0 })
    } else {
      introTimeline = gsap.timeline({
        onComplete: () => {
          introComplete = true
          exitWhenReady()
        },
      })
      introTimeline
        .fromTo(
          logoRef.current,
          { autoAlpha: 0, filter: 'blur(18px)', scale: 0.92 },
          {
            autoAlpha: 1,
            filter: 'blur(0px) drop-shadow(0 0 24px rgba(207, 162, 73, .22))',
            scale: 1,
            duration: 0.82,
            ease: 'power3.out',
          },
        )
        .fromTo(
          shineRef.current,
          { xPercent: -120, autoAlpha: 0 },
          { xPercent: 120, autoAlpha: 1, duration: 0.9, ease: 'power1.inOut' },
          0.35,
        )
        .fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.5, ease: 'power1.inOut' },
          0,
        )
        .fromTo(
          taglineRef.current,
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          0.82,
        )

      ringTween = gsap.to(ringRef.current, {
        rotation: 360,
        duration: 5,
        repeat: -1,
        ease: 'none',
      })
    }

    if (!appReady) window.addEventListener('load', handleAppReady, { once: true })
    const minimumTimer = window.setTimeout(() => {
      minimumDurationComplete = true
      exitWhenReady()
    }, Math.max(0, 1500 - (Date.now() - startedAt)))
    exitWhenReady()

    return () => {
      window.removeEventListener('load', handleAppReady)
      window.clearTimeout(minimumTimer)
      introTimeline?.kill()
      ringTween?.kill()
      exitTween?.kill()
    }
  }, [])

  /* Reveal on scroll — adds .in to .reveal elements as they enter view */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('in')
              io.unobserve(en.target)
            }
          })
        },
        { threshold: 0.12 },
      )
      els.forEach((el) => io.observe(el))
      return () => io.disconnect()
    }
    els.forEach((el) => el.classList.add('in'))
  }, [])

  /* "Book this focus" preselects the booking form's service */
  const handleBookFocus = (service) => {
    setSelectedService(service)
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
    setTimeout(() => {
      document.getElementById('fName')?.focus({ preventScroll: true })
    }, 650)
  }

  return (
    <>
      <div
        className="page-loader"
        ref={loaderRef}
        aria-hidden="true"
      >
        <div className="page-loader__content">
          <div className="page-loader__mark">
            <span className="page-loader__ring" ref={ringRef} />
            <div className="page-loader__logo-window">
              <img src={emblem} alt="" ref={logoRef} />
              <span className="page-loader__shine-mask" aria-hidden="true">
                <span className="page-loader__shine" ref={shineRef} />
              </span>
            </div>
          </div>
          <div className="page-loader__progress" aria-hidden="true">
            <span ref={progressRef} />
          </div>
          <p className="page-loader__tagline" ref={taglineRef}>
            Confidence &amp; Charisma Coaching
          </p>
        </div>
      </div>
      <Header />
      <main id="top">
        <Hero />
        <Marquee />
        <About />
        <Services onBookFocus={handleBookFocus} />
        <Programs />
        <Testimonials />
        <BeginToday />
        <section id="book">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-num">05</span>
              <h2>
                Book a <em>Consultation</em>
              </h2>
              <span className="rule"></span>
            </div>
            <div className="book-grid">
              <Contact />
              <BookingForm service={selectedService} onServiceChange={setSelectedService} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
