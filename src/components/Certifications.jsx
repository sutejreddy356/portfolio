import { useState, useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CERTIFICATES = [
  {
    id: 'java-fullstack',
    title: 'Java Full Stack Internship Credential',
    org: 'EduSkills',
    issued: 'June 2026',
    image: '/java-fullstack-cert.jpg',
    skills: ['Java', 'Spring Boot', 'Hibernate', 'MySQL'],
  },
  {
    id: 'deloitte',
    title: 'Deloitte Data Analytics Job Simulation',
    org: 'Deloitte',
    issued: 'April 2026',
    image: '/deloitte-cert.jpg',
    skills: ['Data Analytics', 'Business Analytics', 'Forensic Technology'],
  },
  {
    id: 'internship',
    title: 'Java Full Stack Internship',
    org: 'EduSkills',
    issued: 'March 2026',
    image: '/internship-cert.jpg',
    skills: ['Java', 'Spring Boot', 'Hibernate', 'SQL', 'Web Development'],
  },
]

export default function Certifications() {
  const sectionRef = useRef(null)
  const [activeCert, setActiveCert] = useState(null)
  const closeBtnRef = useRef(null)
  const [failedImages, setFailedImages] = useState(new Set())

  const handleImageError = useCallback((id) => {
    setFailedImages((prev) => new Set(prev).add(id))
  }, [])

  // Close modal on Escape key
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') setActiveCert(null)
    },
    []
  )

  // Modal lifecycle
  useEffect(() => {
    if (activeCert) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
      // Auto-focus the close button for accessibility
      requestAnimationFrame(() => closeBtnRef.current?.focus())
    } else {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [activeCert, handleKeyDown])

  // Download the certificate image with a clean filename
  const handleDownload = useCallback(async () => {
    if (!activeCert) return
    try {
      const response = await fetch(activeCert.image)
      const blob = await response.blob()
      const ext = blob.type === 'image/png' ? 'png' : 'jpg'
      const filename = `${activeCert.title.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()}.${ext}`
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch {
      // Fallback: open the image in a new tab so the user can save manually
      window.open(activeCert.image, '_blank')
    }
  }, [activeCert])

  // GSAP scroll animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'top 25%',
          toggleActions: 'play none none none',
        },
      })
      tl.fromTo('.cert-label', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
        .fromTo('.cert-title', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out' }, '-=0.3')
        .fromTo('.cert-card', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power4.out' }, '-=0.4')

      // Subtle parallax on certificate images (applied to wrapper to avoid transform conflict with hover scale)
      gsap.to('.img-parallax-wrap', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <>
      <section id="certifications" ref={sectionRef} className="relative section-padding overflow-hidden" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="section-container">
          <div className="cert-label section-label" style={{ opacity: 0 }}>
            <span>CREDENTIALS</span>
          </div>

          <div className="cert-title" style={{ opacity: 0 }}>
            <h2 className="font-[var(--font-display)] text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-[1.05] text-[var(--color-text)] tracking-tight">
              Certifications &amp;
              <br />
              <span className="italic font-normal text-[var(--color-text-dim)]">Credentials</span>
            </h2>
          </div>

          {/* ─── Premium Certificate Gallery ─── */}
          <div className="mt-12 md:mt-16 grid md:grid-cols-3 gap-8 md:gap-8">
            {CERTIFICATES.map((cert) => {
              const isFailed = failedImages.has(cert.id)

              return (
                <div
                  key={cert.id}
                  className="cert-card group relative flex flex-col"
                  style={{ opacity: 0 }}
                >
                  {/* ─── Card Container ─── */}
                  <div className="relative overflow-hidden rounded-[24px] bg-[var(--card-dark-bg)] border border-[var(--card-dark-border)] transition-all duration-500 ease-out hover:border-white/15 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] hover:-translate-y-1">
                    {/* Image area */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
                      {/* Skeleton placeholder shown while loading */}
                      <div className="absolute inset-0 bg-white/[0.03] animate-pulse" />

                      {/* Actual certificate image */}
                      {!isFailed ? (
                        <div className="img-parallax-wrap relative z-10 w-full h-full">
                          <img
                            src={cert.image}
                            alt={cert.title}
                            loading="lazy"
                            onError={() => handleImageError(cert.id)}
                            className="img-parallax w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
                          />
                        </div>
                      ) : (
                        /* Fallback when image fails to load */
                        <div className="relative z-10 flex flex-col items-center justify-center w-full h-full text-white/30">
                          <svg className="w-10 h-10 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="text-[9px] tracking-[0.2em] uppercase">Preview unavailable</span>
                        </div>
                      )}

                      {/* Dark gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-95 z-20" />

                      {/* Hover shine effect */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20">
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.04] to-white/0" />
                      </div>

                      {/* Content overlaying the image */}
                      <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-7 z-30">
                        <h3 className="text-white text-lg md:text-xl font-semibold leading-snug drop-shadow-sm">
                          {cert.title}
                        </h3>
                        <div className="mt-2 flex items-center gap-2">
                          <span className="text-[9px] tracking-[0.2em] uppercase text-white/60">{cert.org}</span>
                          <span className="text-white/30">·</span>
                          <span className="text-[9px] tracking-[0.2em] uppercase text-white/60">{cert.issued}</span>
                        </div>

                        {/* Skills — slide up on hover */}
                        <div className="mt-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                          <span className="text-[8px] tracking-[0.25em] uppercase text-white/40">Skills</span>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {cert.skills.map((s) => (
                              <span
                                key={s}
                                className="text-[8px] tracking-[0.1em] uppercase border border-white/20 px-2.5 py-1 text-white/70"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ─── View Certificate Button ─── */}
                    <div className="p-4 md:p-5 flex items-center justify-between border-t border-white/5">
                      <span className="text-[10px] tracking-[0.15em] uppercase text-white/40">
                        Credential
                      </span>
                      <button
                        onClick={() => setActiveCert(cert)}
                        disabled={isFailed}
                        className="relative inline-flex items-center gap-2 px-4 py-2 text-[10px] font-medium tracking-[0.15em] uppercase text-white bg-white/5 border border-white/10 rounded-full transition-all duration-300 ease-out hover:bg-white hover:text-black hover:border-white group/btn disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white/5 disabled:hover:text-white"
                      >
                        <span>View</span>
                        <svg className="w-3 h-3 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── Full-Screen Modal ─── */}
      {activeCert && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-sm"
          style={{ animation: 'fadeIn 0.25s ease-out' }}
          onClick={() => setActiveCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Certificate preview"
        >
          {/* Top bar: title + actions */}
          <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-5 md:px-8 py-4 md:py-6 bg-gradient-to-b from-black/50 to-transparent">
            <span className="text-xs md:text-sm text-white/70 font-medium truncate max-w-[60%]">
              {activeCert.title}
            </span>
            <div className="flex items-center gap-3">
              {/* Download button */}
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-4 py-2 text-[10px] font-medium tracking-[0.15em] uppercase text-white bg-white/10 hover:bg-white/20 border border-white/15 hover:border-white/30 rounded-full transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-white/40"
                aria-label="Download certificate"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                <span className="hidden sm:inline">Download</span>
              </button>

              {/* Close button */}
              <button
                ref={closeBtnRef}
                onClick={() => setActiveCert(null)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-300 text-white/80 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/40"
                aria-label="Close certificate preview"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="relative max-w-full max-h-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={activeCert.image}
              alt="Certificate full view"
              className="max-w-[90vw] max-h-[90vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
              style={{ boxShadow: '0 0 80px rgba(0,0,0,0.5)', animation: 'scaleIn 0.3s ease-out' }}
            />
          </div>

          {/* Hint */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.15em] uppercase text-white/30 select-none">
            Click anywhere or press Esc to close
          </div>
        </div>
      )}

      {/* ─── Modal Animations ─── */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  )
}
