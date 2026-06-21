import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    id: 'finzen',
    title: 'FINZEN',
    category: 'AI Stock Market Intelligence Platform',
    image: '/finzen-dashboard.png',
    year: '2026',
    github: 'https://github.com/sutejreddy356',
  },
  {
    id: 'ai-assistant',
    title: 'AI ASSISTANT',
    category: 'Conversational Artificial Intelligence',
    image: '/ai-assistant.png',
    year: '2026',
    github: 'https://github.com/sutejreddy356',
  },
  {
    id: 'digit-recognition',
    title: 'Handwritten Digit Recognition',
    category: 'Deep Learning Computer Vision',
    image: '/digitai-home.png',
    year: '2025',
    github: 'https://github.com/sutejreddy356',
  },
  {
    id: 'face-detection',
    title: 'Face Detection System',
    category: 'Computer Vision',
    image: '/face-detection.jpg',
    year: '2025',
    github: 'https://github.com/sutejreddy356',
  },
]

export default function Projects() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'top 25%',
          toggleActions: 'play none none none',
        },
      })
      tl.fromTo('.projects-label', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
        .fromTo('.projects-title-block', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out' }, '-=0.3')
        .fromTo('.project-card', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power4.out' }, '-=0.4')
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="relative section-padding overflow-hidden" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="section-container">
        <div className="projects-label section-label" style={{ opacity: 0 }}>
          <span>SELECTED WORK</span>
        </div>

        <div className="projects-title-block mb-12 md:mb-16" style={{ opacity: 0 }}>
          <h2 className="font-[var(--font-display)] text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-[1.0] text-[var(--color-text)] tracking-tight">
            Featured
            <br />
            <span className="italic font-normal text-[var(--color-text-dim)]">Projects</span>
          </h2>
          <p className="mt-4 text-sm text-[var(--color-text-muted)] font-light max-w-xl">
            A collection of AI, Machine Learning, Computer Vision and Full Stack projects focused on
            solving real-world problems through intelligent software systems.
          </p>
        </div>

        {/* 2-column responsive grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          {PROJECTS.map((project) => (
            <div key={project.id} className="project-card group" style={{ opacity: 0 }}>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-border-hover)] transition-all duration-500 hover:-translate-y-[6px] hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden"
              >
                {/* Image on top */}
                <div className="project-image-wrap relative w-full aspect-[16/10] overflow-hidden bg-[var(--color-surface-hover)]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Year badge */}
                  <div className="absolute top-4 right-4">
                    <span className="text-[8px] tracking-[0.2em] uppercase text-white/70 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      {project.year}
                    </span>
                  </div>
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>

                {/* Title below image */}
                <div className="p-6 md:p-8">
                  <h3 className="font-[var(--font-display)] text-xl md:text-2xl font-bold text-[var(--color-text)] leading-tight group-hover:text-[var(--color-text)]/80 transition-colors duration-300">
                    {project.title}
                  </h3>
                  {/* Category below title */}
                  <p className="mt-2 text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] font-medium">
                    {project.category}
                  </p>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
