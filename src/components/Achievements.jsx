import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: '4+', label: 'Major Projects' },
  { value: '3+', label: 'Professional Certifications' },
  { value: '1+', label: 'Internship Experience' },
  { value: '10+', label: 'Technologies Mastered' },
]

export default function Achievements() {
  const sectionRef = useRef(null)
  const countersRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', end: 'top 40%', toggleActions: 'play none none none' },
      })
      tl.fromTo('.achievement-stat', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power4.out' })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative section-padding overflow-hidden" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="section-container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="achievement-stat text-center" style={{ opacity: 0 }}>
              <span
                className="block font-[var(--font-display)] text-[clamp(2.5rem,5vw,4rem)] font-bold text-[var(--color-text)] leading-none"
                ref={(el) => (countersRef.current[i] = el)}
              >
                {stat.value}
              </span>
              <span className="block mt-3 text-[10px] tracking-[0.25em] uppercase text-[var(--color-text-dim)]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
