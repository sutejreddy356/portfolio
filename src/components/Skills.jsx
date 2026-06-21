import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    items: ['Java', 'Python', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frontend Engineering',
    items: ['React', 'Vite', 'Responsive Design', 'UI Development', 'Component Architecture'],
  },
  {
    title: 'Backend Engineering',
    items: ['Spring Boot', 'REST APIs', 'Node.js', 'Authentication Systems', 'Backend Architecture'],
  },
  {
    title: 'Databases & Cloud',
    items: ['MySQL', 'Firebase', 'Database Design', 'Real-Time Systems', 'Cloud Integration'],
  },
  {
    title: 'AI & Machine Learning',
    items: ['TensorFlow', 'Scikit-Learn', 'OpenCV', 'CNN', 'LSTM', 'Deep Learning', 'Computer Vision', 'NLP'],
  },
  {
    title: 'Tools & Development',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Maven', 'Figma'],
  },
]

const PROFICIENCIES = [
  { label: 'Python', pct: 90 },
  { label: 'Java', pct: 85 },
  { label: 'Machine Learning', pct: 85 },
  { label: 'Spring Boot', pct: 80 },
  { label: 'React', pct: 75 },
  { label: 'Computer Vision', pct: 80 },
]

export default function Skills() {
  const sectionRef = useRef(null)
  const barsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title reveal
      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', end: 'top 35%', toggleActions: 'play none none none' },
      })
      tl.fromTo('.skills-label', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
        .fromTo('.skills-title-block', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power4.out' }, '-=0.3')
        .fromTo('.skill-category', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, '-=0.4')

      // Proficiency bars animate on scroll
      gsap.fromTo(
        '.proficiency-bar-fill',
        { width: '0%' },
        {
          width: (i) => `${PROFICIENCIES[i].pct}%`,
          duration: 1.5,
          ease: 'power4.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.proficiencies-wrap',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="relative section-padding overflow-hidden">
      <div className="section-container">
        <div className="skills-label section-label" style={{ opacity: 0 }}>
          <span>Skills</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: Title & Proficiency Bars */}
          <div className="skills-title-block" style={{ opacity: 0 }}>
            <h2 className="font-[var(--font-display)] text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-[1.05] text-[var(--color-text)] tracking-tight">
              Expertise &amp;
              <br />
              <span className="italic font-normal text-[var(--color-text-dim)]">Technical Stack</span>
            </h2>
            <p className="mt-6 text-sm text-[var(--color-text-muted)] font-light leading-relaxed max-w-sm">
              Technologies, frameworks and tools I use to build intelligent, scalable and
              production-ready software systems.
            </p>

            {/* Proficiency Bars */}
            <div className="proficiencies-wrap mt-10 space-y-5">
              {PROFICIENCIES.map((p, i) => (
                <div key={p.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium text-[var(--color-text)]/80">{p.label}</span>
                    <span className="text-[10px] text-[var(--color-text-dim)]">{p.pct}%</span>
                  </div>
                  <div className="proficiency-bar-track">
                    <div
                      className="proficiency-bar-fill"
                      ref={(el) => (barsRef.current[i] = el)}
                      style={{ width: '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Skill Categories */}
          <div className="grid grid-cols-2 gap-8 md:gap-10 content-start">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.title} className="skill-category" style={{ opacity: 0 }}>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[var(--color-text-dim)] block mb-4">{cat.title}</span>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((sk) => (
                    <span key={sk} className="skill-tag">{sk}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
