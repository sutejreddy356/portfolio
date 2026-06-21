import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FOCUS_AREAS = [
  'Machine Learning',
  'Deep Learning',
  'Computer Vision',
  'Full Stack Development',
  'Backend Engineering',
  'Data Analytics',
  'AI Product Development',
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', end: 'top 35%', toggleActions: 'play none none none' },
      })

      tl.fromTo('.about-label', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
        .fromTo('.about-title', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out' }, '-=0.3')
        .fromTo('.about-text', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out' }, '-=0.4')
        .fromTo('.about-focus', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out' }, '-=0.3')
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative section-padding overflow-hidden">
      <div className="section-container">
        <div className="about-label section-label" style={{ opacity: 0 }}>
          <span>About Me</span>
        </div>

        <div className="grid md:grid-cols-5 gap-16 md:gap-24">
          <div className="md:col-span-3">
            <h2 className="about-title font-[var(--font-display)] text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.1] text-[var(--color-text)] mb-10 tracking-tight" style={{ opacity: 0 }}>
              Building intelligent
              <br />
              <span className="italic font-normal text-[var(--color-text-dim)]">systems</span> for
              <br />
              real-world impact.
            </h2>

            <div className="space-y-5 text-base md:text-lg font-light leading-relaxed text-[var(--color-text-muted)] max-w-xl">
              <p className="about-text" style={{ opacity: 0 }}>
                I am a Computer Science Engineering student passionate about Artificial Intelligence,
                Machine Learning, Full Stack Development and Intelligent Systems.
              </p>
              <p className="about-text" style={{ opacity: 0 }}>
                I enjoy building real-world software solutions that combine AI capabilities with modern
                software engineering practices.
              </p>
            </div>

            {/* Focus Areas */}
            <div className="mt-12">
              <span className="text-[10px] tracking-[0.25em] uppercase text-[var(--color-text-dim)]">My focus areas</span>
              <div className="mt-4 flex flex-wrap gap-2">
                {FOCUS_AREAS.map((area) => (
                  <span key={area} className="about-focus skill-tag" style={{ opacity: 0 }}>
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Editorial accent */}
          <div className="md:col-span-2 relative flex items-start justify-center pt-8">
            <div className="relative">
              <div className="w-[200px] md:w-[260px] aspect-square border border-[var(--color-border)] bg-[var(--color-surface)] flex flex-col items-center justify-center p-8">
                <span className="text-[7rem] md:text-[8rem] font-[var(--font-display)] font-black text-[var(--color-text)]/10 leading-none">AI</span>
                <span className="mt-4 text-[9px] tracking-[0.3em] uppercase text-[var(--color-text-dim)]">Engineering</span>
                <span className="mt-1 text-[9px] tracking-[0.3em] uppercase text-[var(--color-text-dim)]/60">Since 2024</span>
              </div>
              <div className="absolute -top-3 -left-3 w-full h-full border border-[var(--color-border)] -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
