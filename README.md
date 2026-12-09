# The Confidencia Studio — Landing Page (React)

Confidence & Charisma Coaching with Julie Singh. Vite + React + JavaScript, plain CSS (no Tailwind, no extra libraries).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
  main.jsx            Entry point
  App.jsx             Renders all sections in order
  index.css           Brand palette, fonts, buttons, section headings, reveal animation
  components/
    Header.jsx/.css       Sticky blurred header, wordmark, nav, gradient Book button
    Hero.jsx/.css         Italiana hero, arch photo, quote badge
    Marquee.jsx/.css      Dark scrolling strip (seamless loop, pauses on hover)
    About.jsx/.css        3-column About the Coach + "This space is for you if..." card
    Services.jsx/.css     Three oval images on a yellow-to-orange gradient
    Programs.jsx/.css     Placeholder program cards (middle one featured)
    Testimonials.jsx/.css Auto-scrolling quote cards (pause on hover)
    BeginToday.jsx/.css   "Begin Today" banner with background photo
    BookingForm.jsx/.css  Consultation request form (validation + email summary, no backend)
    Contact.jsx/.css      Contact card: email, phone, social links
    Footer.jsx/.css       Dark footer with the holographic emblem
  data/
    services.js       Service cards (title, copy, image, booking value)
    programs.js       Placeholder program cards
    testimonials.js   10 client testimonials
  assets/
    julie-singh-hero.jpg   Hero portrait (checkered blazer)
    julie-about.jpg        About portrait (red blazer, pointing)
    julie-turquoise.jpg    Contact photo (turquoise earrings)
    service-interview.png  Job readiness / interview skills
    service-laptop.png     Dare to Grow
    service-purpose.png    Purpose-driven life
    begin-today.jpg        Begin Today banner background
    logo-emblem.png        Holographic TCS emblem (footer)
```

## Notes

- Programs are placeholders — titles, format, duration and pricing are "To be confirmed" until the client confirms them.
- Social links (Instagram / Facebook / LinkedIn) are placeholders — real URLs still to be added.
- The booking form sends nothing by itself: it prepares a request summary with "Send by Email" (mailto) and "Copy Request" buttons.
