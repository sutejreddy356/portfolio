import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const EXPERIENCES = [
  {
    role: 'Java Full Stack Developer Intern',
    organization: 'AICTE – EduSkills Virtual Internship',
    duration: 'January 2026 – March 2026',
    highlights: [
      'HTML', 'CSS', 'Bootstrap', 'JavaScript', 'jQuery',
      'Core Java', 'Advanced Java', 'Spring Framework',
      'Spring Boot', 'Hibernate', 'MySQL', 'Git & GitHub',
    ],
    description:
      'Completed a virtual internship focused on building full stack Java applications using Spring Boot and modern web technologies.',
  },
]

export default function Experience() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', end: 'top 35%', toggleActions: 'play none none none' },
      })
      tl.fromTo('.exp-label', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
        .fromTo('.exp-title', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power4.out' }, '-=0.3')
        .fromTo('.exp-card', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out' }, '-=0.4')
        .fromTo('.exp-tag', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.03, ease: 'power3.out' }, '-=0.3')
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="relative section-padding overflow-hidden">
      <div className="section-container">
        <div className="exp-label section-label" style={{ opacity: 0 }}>
          <span>Experience</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: Title */}
          <div className="exp-title" style={{ opacity: 0 }}>
            <h2 className="font-[var(--font-display)] text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-[1.05] text-[var(--color-text)] tracking-tight">
              Internships &amp;
              <br />
              <span className="italic font-normal text-[var(--color-text-dim)]">Professional Development</span>
            </h2>
          </div>

          {/* Right: Timeline */}
          <div className="exp-card relative" style={{ opacity: 0 }}>
            <div className="absolute left-0 top-2 bottom-2 w-px bg-[var(--color-border)]" />

            {EXPERIENCES.map((exp) => (
              <div key={exp.role} className="relative pl-10">
                <div className="absolute left-0 top-3 w-2.5 h-2.5 rounded-full bg-[var(--color-accent)] -translate-x-1/2" />

                <div className="premium-card p-8 md:p-10 rounded-sm">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[var(--color-text-dim)]">Internship</span>
                  <h3 className="mt-2 font-[var(--font-display)] text-xl md:text-2xl font-bold text-[var(--color-text)]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--color-text-muted)]">{exp.organization}</p>
                  <p className="text-[10px] tracking-[0.15em] uppercase text-[var(--color-text-dim)] mt-1">{exp.duration}</p>

                  <p className="mt-4 text-sm text-[var(--color-text-muted)] font-light leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <div className="mt-6">
                    <span className="text-[9px] tracking-[0.25em] uppercase text-[var(--color-text-dim)]">Highlights</span>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {exp.highlights.map((h) => (
                        <span key={h} className="exp-tag text-[8px] tracking-[0.1em] uppercase border border-[var(--color-border)] px-2.5 py-1 text-[var(--color-text-muted)]" style={{ opacity: 0 }}>
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
