import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TIMELINE_ITEMS = [
  {
    year: '2024',
    title: 'Programming',
    description: 'Started with Java and Python fundamentals, building a strong foundation in computer science.',
  },
  {
    year: '2024',
    title: 'Java Development',
    description: 'Advanced Java concepts, Spring Boot framework, and building enterprise-grade applications.',
  },
  {
    year: '2025',
    title: 'Full Stack Development',
    description: 'React, Node.js, databases, and end-to-end application development.',
  },
  {
    year: '2025-26',
    title: 'AI & Machine Learning',
    description: 'TensorFlow, Scikit-Learn, and building intelligent systems with real-world applications.',
  },
]

export default function Timeline() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          end: 'top 20%',
          toggleActions: 'play none none none',
        },
      })

      tl.fromTo(
        '.timeline-label',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
      )
      .fromTo(
        '.timeline-title',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power4.out' },
        '-=0.3'
      )

      gsap.fromTo(
        '.timeline-item',
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 50%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative section-padding overflow-hidden">
      <div className="section-container">
        {/* Section label */}
        <div className="timeline-label section-label">
          <span>Timeline</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: Title */}
          <div className="timeline-title">
            <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.05] text-gray-900 dark:text-gray-100 tracking-tight">
              Learning
              <br />
              <span className="italic font-normal text-gray-900/30 dark:text-gray-100/30">Journey</span>
            </h2>
            <p className="mt-6 text-sm text-gray-900/50 dark:text-gray-100/50 font-light leading-relaxed max-w-sm">
              My path from fundamentals to AI engineering.
            </p>
            <div className="hidden md:block mt-12">
              <span className="text-[10px] tracking-[0.3em] uppercase text-gray-900/30 dark:text-gray-100/30">
                → Scroll to explore
              </span>
            </div>
          </div>

          {/* Right: Timeline */}
          <div className="relative">
            <div className="absolute left-[7px] top-0 bottom-0 w-[1px] bg-gray-900/10 dark:bg-gray-100/10" />

            <div className="space-y-12">
              {TIMELINE_ITEMS.map((item, index) => (
                <div key={index} className="timeline-item relative pl-10">
                  <div className="absolute left-0 top-2 w-[15px] h-[15px] rounded-full border border-gray-900/30 dark:border-gray-100/30 bg-[var(--color-bg)] dark:bg-[#0a0a0a] flex items-center justify-center -translate-x-1/2">
                    <div className="w-[5px] h-[5px] rounded-full bg-gray-900/60 dark:bg-gray-100/60" />
                  </div>

                  <span className="text-[10px] tracking-[0.3em] uppercase text-gray-900/40 dark:text-gray-100/40">
                    {item.year}
                  </span>

                  <h3 className="mt-2 font-display text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-900/50 dark:text-gray-100/50 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
