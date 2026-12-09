import './Marquee.css'

/* Word order matches the design HTML: Confidence, Charisma, Presence,
   Self-Belief, Voice, Purpose. Rendered twice for a seamless loop. */
const WORDS = ['Confidence', 'Charisma', 'Presence', 'Self-Belief', 'Voice', 'Purpose']

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...WORDS, ...WORDS].map((word, i) => (
          <span key={i}>{word}</span>
        ))}
      </div>
    </div>
  )
}
