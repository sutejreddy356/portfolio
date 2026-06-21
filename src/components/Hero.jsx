import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const containerRef = useRef(null)
  const overlayRef = useRef(null)
  const kothaRef = useRef(null)
  const sutejRef = useRef(null)
  const reddyRef = useRef(null)
  const imageMaskRef = useRef(null)
  const imageRef = useRef(null)
  const subtitleRef = useRef(null)
  const rolesRef = useRef(null)
  const metaRef = useRef(null)
  const scrollIndicatorRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

    // 1. Page overlay fades out
    tl.to(overlayRef.current, { opacity: 0, duration: 0.6, ease: 'power2.out' })

    // 2. Nav reveals
    tl.call(() => {
      const navEl = document.querySelector('nav')
      if (navEl) {
        gsap.set(navEl, { y: -30, opacity: 0 })
        gsap.to(navEl, { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out', clearProps: 'transform' })
      }
    }, [], '-=0.2')

    // 3. KOTHA reveals first
    tl.fromTo(
      kothaRef.current,
      { y: 140, opacity: 0, rotateX: 10 },
      { y: 0, opacity: 1, rotateX: 0, duration: 0.9, ease: 'power4.out' }
    )

    // 4. SUTEJ reveals second
    tl.fromTo(
      sutejRef.current,
      { y: 140, opacity: 0, rotateX: 10 },
      { y: 0, opacity: 1, rotateX: 0, duration: 0.9, ease: 'power4.out' },
      '-=0.5'
    )

    // 5. REDDY reveals third
    tl.fromTo(
      reddyRef.current,
      { y: 140, opacity: 0, rotateX: 10 },
      { y: 0, opacity: 1, rotateX: 0, duration: 0.9, ease: 'power4.out' },
      '-=0.5'
    )

    // 6. Portrait mask reveal — image slides in from the right
    tl.to(imageMaskRef.current, { clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'power4.out' }, '-=0.7')
    tl.fromTo(imageRef.current, { scale: 1.15 }, { scale: 1, duration: 1.5, ease: 'power3.out' }, '-=1.1')

    // 7. Roles
    tl.fromTo(rolesRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=0.4')

    // 8. Description
    tl.fromTo(subtitleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.3')

    // 9. Meta info
    tl.fromTo(metaRef.current, { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.2')

    // 10. Scroll indicator
    tl.fromTo(scrollIndicatorRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.2')

    // Parallax for portrait — subtle upward movement on scroll
    const parallaxCtx = gsap.context(() => {
      gsap.to(imageRef.current, {
        y: 80,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      })
    }, containerRef)

    return () => { tl.kill(); parallaxCtx.revert() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section id="hero" ref={containerRef} className="relative min-h-screen flex items-center overflow-visible" style={{ backgroundColor: 'var(--color-bg)' }}>
      {/* Page overlay */}
      <div ref={overlayRef} className="page-overlay" />

      <div className="section-container relative z-20 w-full pt-32 md:pt-40 pb-16">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center min-h-[70vh]">
          {/* ─── LEFT: Editorial Typography ─── */}
          <div className="relative">
            {/* KOTHA */}
            <div ref={kothaRef} className="hero-name-line" style={{ opacity: 0, transform: 'translateY(140px) rotateX(10deg)' }}>
              <h1 className="editorial-heading text-[clamp(3.5rem,14vw,9rem)] !leading-[0.92] pb-1">
                KOTHA
              </h1>
            </div>

            {/* SUTEJ — J must NEVER be clipped */}
            <div ref={sutejRef} className="hero-name-line" style={{ opacity: 0, transform: 'translateY(140px) rotateX(10deg)' }}>
              <h1 className="editorial-heading text-[clamp(4rem,16vw,10.5rem)] !leading-[1.0] pb-2 tracking-[0.04em] overflow-visible">
                SUTEJ
              </h1>
            </div>

            {/* REDDY */}
            <div ref={reddyRef} className="hero-name-line" style={{ opacity: 0, transform: 'translateY(140px) rotateX(10deg)' }}>
              <h1 className="editorial-heading text-[clamp(3.5rem,14vw,9rem)] !leading-[0.92]">
                REDDY
              </h1>
            </div>

            {/* Roles */}
            <div ref={rolesRef} style={{ opacity: 0 }}>
              <div className="flex items-center gap-4 mt-10 md:mt-12">
                <div className="h-px w-10 bg-[var(--color-text)]/30" />
                <span className="text-[9px] tracking-[0.35em] uppercase text-[var(--color-text-muted)] font-medium">Roles</span>
              </div>
              <div className="mt-4 space-y-1">
                <p className="text-[clamp(0.95rem,1.5vw,1.25rem)] font-light tracking-[0.25em] text-[var(--color-text)]/70 uppercase">AI Engineer</p>
                <p className="text-[clamp(0.95rem,1.5vw,1.25rem)] font-light tracking-[0.25em] text-[var(--color-text)]/70 uppercase">Full Stack Developer</p>
                <p className="text-[clamp(0.95rem,1.5vw,1.25rem)] font-light tracking-[0.25em] text-[var(--color-text)]/70 uppercase">Machine Learning Enthusiast</p>
              </div>
            </div>

            {/* Description */}
            <p ref={subtitleRef} className="mt-8 text-sm md:text-base font-light leading-relaxed text-[var(--color-text-muted)] max-w-lg" style={{ opacity: 0 }}>
              Building intelligent software, AI-powered applications and scalable digital experiences
              through Machine Learning, Computer Vision and Full Stack Development.
            </p>

            {/* Meta info */}
            <div ref={metaRef} className="flex flex-wrap gap-x-8 gap-y-2 mt-6" style={{ opacity: 0 }}>
              <div>
                <span className="text-[9px] tracking-[0.25em] uppercase text-[var(--color-text-dim)]">Location</span>
                <p className="text-xs font-medium text-[var(--color-text)]/70 mt-0.5">Hyderabad, India</p>
              </div>
              <div>
                <span className="text-[9px] tracking-[0.25em] uppercase text-[var(--color-text-dim)]">Education</span>
                <p className="text-xs font-medium text-[var(--color-text)]/70 mt-0.5">B.Tech Computer Science Engineering</p>
              </div>
              <div>
                <span className="text-[9px] tracking-[0.25em] uppercase text-[var(--color-text-dim)]">Graduation</span>
                <p className="text-xs font-medium text-[var(--color-text)]/70 mt-0.5">2027</p>
              </div>
            </div>
          </div>

          {/* ─── RIGHT: Editorial Portrait ─── */}
          <div className="relative flex justify-center md:justify-end items-center">
            <div className="relative w-full max-w-[380px]">
              <div
                ref={imageMaskRef}
                className="relative w-full aspect-[3/4] overflow-hidden"
                style={{ clipPath: 'inset(0 100% 0 0)', backgroundColor: 'var(--color-surface)' }}
              >
                <div
                  ref={imageRef}
                  className="w-full h-full"
                  style={{ transform: 'scale(1.15)' }}
                >
                  <img
                    src="/sutej-profile.jpg"
                    alt="Kotha Sutej Reddy"
                    className="w-full h-full object-cover object-center"
                    style={{ willChange: 'transform' }}
                  />
                </div>

                {/* Editorial vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/[0.25] via-transparent to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/[0.10] to-transparent pointer-events-none" />

                {/* Fine white border line — editorial magazine detail */}
                <div className="absolute inset-[1px] border border-white/10 pointer-events-none" />
              </div>

              {/* Offset frame — Majd-style composition detail */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-[var(--color-border)] -z-10" />

              {/* Caption below image */}
              <div className="absolute -bottom-6 left-0 z-20">
                <p className="text-[9px] tracking-[0.3em] uppercase text-[var(--color-text-dim)]">KOTHA SUTEJ REDDY</p>
                <p className="text-[9px] tracking-[0.3em] uppercase text-[var(--color-text-dim)]/60 mt-1">AI Engineer</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div ref={scrollIndicatorRef} className="hidden md:flex items-center gap-3 mt-16 md:mt-24" style={{ opacity: 0 }}>
          <div className="w-8 h-px bg-[var(--color-text-dim)]" />
          <span className="text-[9px] tracking-[0.4em] uppercase text-[var(--color-text-dim)]">Scroll</span>
          <svg className="w-3.5 h-3.5 text-[var(--color-text-dim)] animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-bg)] to-transparent pointer-events-none z-10" />
    </section>
  )
}
