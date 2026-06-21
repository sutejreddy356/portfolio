import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion'

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const ALL_SECTIONS = [
  { label: 'Hero', href: '#hero' },
  ...NAV_ITEMS,
]

/* ───────────────────────────────────────────────
   Magnetic wrapper — subtly pulls child toward cursor
   ─────────────────────────────────────────────── */
function MagneticWrap({ children, className = '', as = 'div' }) {
  const ref = useRef(null)

  const onMouseMove = useCallback((e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    ref.current.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`
  }, [])

  const onMouseLeave = useCallback(() => {
    if (!ref.current) return
    ref.current.style.transform = 'translate(0px, 0px)'
  }, [])

  const Tag = motion[as]
  return (
    <Tag
      ref={ref}
      className={className}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)' }}
    >
      {children}
    </Tag>
  )
}

/* ───────────────────────────────────────────────
   Animated pulse dot beside the logo
   ─────────────────────────────────────────────── */
function LogoDot() {
  return (
    <motion.span
      className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
      style={{ backgroundColor: 'var(--color-text)' }}
      animate={{ scale: [1, 1.6, 1], opacity: [0.6, 1, 0.6] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

/* ───────────────────────────────────────────────
   Smooth scroll helper
   ─────────────────────────────────────────────── */
function scrollToSection(href, closeMobile) {
  closeMobile?.()
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

/* ═══════════════════════════════════════════════
   NAV COMPONENT
   ═══════════════════════════════════════════════ */
export default function Nav() {
  const [activeSection, setActiveSection] = useState('#hero')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolledPast, setScrolledPast] = useState(false)
  const [scrollDown, setScrollDown] = useState(false)
  const [isIdle, setIsIdle] = useState(true)
  const prevScrollY = useRef(0)
  const sectionVisibility = useRef({})
  const animFrame = useRef(null)
  const idleTimer = useRef(null)

  /* ─── Scroll tracking ─── */
  const { scrollY, scrollYProgress } = useScroll()
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolledPast(latest > 60)
    setScrollDown(latest > prevScrollY.current && latest > 100)
    prevScrollY.current = latest

    // Idle detection: reset timer on every scroll
    setIsIdle(false)
    if (idleTimer.current) clearTimeout(idleTimer.current)
    idleTimer.current = setTimeout(() => setIsIdle(true), 2000)
  })

  /* ─── Active section via IntersectionObserver ─── */
  useEffect(() => {
    const sections = ALL_SECTIONS.map((item) => document.querySelector(item.href)).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          sectionVisibility.current[entry.target.id] = entry.isIntersecting
        })

        if (animFrame.current) cancelAnimationFrame(animFrame.current)
        animFrame.current = requestAnimationFrame(() => {
          let best = '#hero'
          let bestRatio = 0
          ALL_SECTIONS.forEach((item) => {
            const el = document.querySelector(item.href)
            if (el) {
              const rect = el.getBoundingClientRect()
              const visible = Math.min(1, Math.max(0, rect.bottom / window.innerHeight))
              if (visible > bestRatio) {
                bestRatio = visible
                best = item.href
              }
            }
          })
          setActiveSection(best)
        })
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5], rootMargin: '-100px 0px -50px 0px' }
    )

    sections.forEach((el) => observer.observe(el))
    return () => {
      if (idleTimer.current) clearTimeout(idleTimer.current)
      observer.disconnect()
      if (animFrame.current) cancelAnimationFrame(animFrame.current)
    }
  }, [])

  const isActive = useCallback((href) => activeSection === href, [activeSection])

  /* ─── Nav entrance variant ─── */
  const navVariants = {
    hidden: { opacity: 0, y: -40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
    },
  }

  /* ─── Nav size variants (scroll-aware) ─── */
  const scrollVariants = {
    expanded: {
      paddingTop: '10px',
      paddingBottom: '10px',
      paddingLeft: '18px',
      paddingRight: '18px',
    },
    compact: {
      paddingTop: '6px',
      paddingBottom: '6px',
      paddingLeft: '14px',
      paddingRight: '14px',
    },
  }

  const bgVariants = {
    top: {
      background: 'rgba(255,255,255,0.55)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
    },
    scrolled: {
      background: 'rgba(255,255,255,0.82)',
      backdropFilter: 'blur(28px)',
      WebkitBackdropFilter: 'blur(28px)',
      boxShadow: '0 10px 50px rgba(0,0,0,0.10)',
    },
  }

  return (
    <>
      <motion.nav
        initial="hidden"
        animate={[
          'visible',
          isIdle && !scrolledPast ? 'float' : 'settle',
        ].filter(Boolean)}
        variants={{
          ...navVariants,
          float: {
            y: [0, -4, 0],
            transition: {
              y: {
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            },
          },
          settle: {
            y: 0,
            transition: { duration: 0.4, ease: 'easeOut' },
          },
        }}
        className="fixed left-1/2 -translate-x-1/2 z-50 w-[92%] sm:w-[75%] md:w-[72%] min-w-0 max-w-[1100px]"
        style={{ top: scrollDown ? '10px' : '18px', transition: 'top 0.6s cubic-bezier(0.22,1,0.36,1)' }}
      >
        <motion.div
          className="flex items-center gap-0 rounded-full border"
          style={{ borderColor: 'rgba(0,0,0,0.08)' }}
          variants={scrollVariants}
          animate={scrolledPast ? 'compact' : 'expanded'}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* ─── Glass background layer ─── */}
          <motion.div
            className="absolute inset-0 rounded-full pointer-events-none"
            variants={bgVariants}
            animate={scrolledPast ? 'scrolled' : 'top'}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ border: '1px solid rgba(0,0,0,0.08)', margin: -1 }}
          />

          {/* ─── SUTEJ® Logo ─── */}
          <MagneticWrap className="relative z-10">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#hero', () => setMobileOpen(false))
              }}
              className="group relative block px-4 py-1.5 mr-1"
            >
              <span
                className="relative text-[11px] font-bold uppercase tracking-[0.15em] transition-all duration-500 ease-out group-hover:scale-[1.05] inline-block"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--color-text)',
                  textShadow: '0 0 0px transparent',
                }}
              >
                SUTEJ®
                <LogoDot />
              </span>
              {/* Glow ring on hover */}
              <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: '0 0 24px rgba(0,0,0,0.08)' }}
              />
            </a>
          </MagneticWrap>

          {/* Divider */}
          <div className="relative z-10 w-px h-4 bg-black/10 hidden md:block" />

          {/* ─── Desktop nav links ─── */}
          <div className="relative z-10 hidden md:flex items-center gap-0.5 px-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                isActive={isActive(item.href)}
                onClick={() => scrollToSection(item.href)}
              />
            ))}
          </div>

          {/* Divider */}
          <div className="relative z-10 w-px h-4 bg-black/10 hidden md:block" />

          {/* ─── Resume CTA ─── */}
          <div className="relative z-10 hidden md:block pl-1">
            <MagneticWrap>
              <motion.a
                href="/resume.pdf"
                download
                className="relative inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-[10px] font-semibold tracking-[0.15em] uppercase overflow-hidden"
                style={{ color: '#FAF7F3', backgroundColor: '#1A1A1A' }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Glow on hover */}
                <motion.span
                  className="absolute inset-0 rounded-full pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  style={{ boxShadow: '0 0 30px rgba(26,26,26,0.35)' }}
                />

                {/* Background lightens on hover */}
                <motion.span
                  className="absolute inset-0 rounded-full pointer-events-none"
                  initial={{ backgroundColor: '#1A1A1A' }}
                  whileHover={{ backgroundColor: '#2A2A2A' }}
                  transition={{ duration: 0.4 }}
                />

                <span className="relative z-10">Resume</span>

                {/* Animated arrow */}
                <motion.span
                  className="relative z-10 inline-flex items-center"
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </motion.span>
              </motion.a>
            </MagneticWrap>
          </div>

          {/* ─── Mobile hamburger ─── */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-10 md:hidden flex flex-col gap-[3px] p-2.5 rounded-full hover:bg-black/[0.04] transition-all duration-300 mr-1"
            aria-label="Toggle navigation"
          >
            <motion.span
              className="block w-4 h-px origin-center"
              style={{ backgroundColor: 'var(--color-text)' }}
              animate={mobileOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            />
            <motion.span
              className="block w-4 h-px"
              style={{ backgroundColor: 'var(--color-text)' }}
              animate={mobileOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
            />
            <motion.span
              className="block w-4 h-px origin-center"
              style={{ backgroundColor: 'var(--color-text)' }}
              animate={mobileOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            />
          </button>
          {/* ─── Progress bar at the bottom of the navbar ─── */}
          <motion.div
            className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full pointer-events-none overflow-hidden"
            style={{ opacity: scrolledPast ? 1 : 0 }}
          >
            {/* Track */}
            <div className="absolute inset-0 bg-black/[0.04] rounded-full" />
            {/* Fill */}
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                width: progressWidth,
                backgroundColor: 'var(--color-text)',
                opacity: 0.5,
              }}
            />
          </motion.div>
        </motion.div>
      </motion.nav>

      {/* ─── Mobile dropdown ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-[60px] left-1/2 -translate-x-1/2 z-40 w-[calc(100%-48px)] max-w-[320px] md:hidden"
          >
            <div
              className="rounded-2xl border overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.55)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                borderColor: 'rgba(0,0,0,0.08)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
              }}
            >
              <div className="flex flex-col gap-0.5 p-2">
                {NAV_ITEMS.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(item.href, () => setMobileOpen(false))
                    }}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.35, ease: 'easeOut' }}
                    className={`text-[11px] tracking-[0.15em] uppercase px-4 py-3 rounded-xl transition-all duration-300 ${
                      isActive(item.href)
                        ? 'text-white bg-[#1A1A1A]'
                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-black/[0.03]'
                    }`}
                  >
                    {item.label}
                  </motion.a>
                ))}
                <div className="h-px bg-black/5 my-2 mx-2" />
                <motion.a
                  href="/resume.pdf"
                  download
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: NAV_ITEMS.length * 0.04, duration: 0.35, ease: 'easeOut' }}
                  className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.15em] uppercase px-4 py-3 rounded-xl text-white bg-[#1A1A1A]"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                  Resume
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ───────────────────────────────────────────────
   NavLink — individual desktop nav item
   ─────────────────────────────────────────────── */
function NavLink({ item, isActive, onClick }) {
  return (
    <MagneticWrap className="relative">
      <a
        href={item.href}
        onClick={(e) => {
          e.preventDefault()
          onClick()
        }}
        className="group relative px-3.5 py-2 block"
      >
        {/* Active pill background */}
        {isActive && (
          <motion.span
            layoutId="activeNavPill"
            className="absolute inset-0 rounded-full"
            style={{ backgroundColor: '#1A1A1A' }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}

        {/* Label */}
        <span
          className={`relative z-10 block text-[10px] font-medium uppercase transition-all duration-[400ms] ease-out ${
            isActive
              ? 'text-[#FAF7F3] tracking-[0.22em]'
              : 'text-[var(--color-text-muted)] group-hover:text-[var(--color-text)] tracking-[0.2em] group-hover:tracking-[0.28em]'
          }`}
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {/* Move-up on hover */}
          <span className="inline-block transition-transform duration-[400ms] ease-out group-hover:-translate-y-[3px]">
            {item.label}
          </span>
        </span>

        {/* Underline that grows from center */}
        <span
          className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-px bg-[var(--color-text)] transition-all duration-[400ms] ease-out ${
            isActive
              ? 'w-0 opacity-0'
              : 'w-0 group-hover:w-[60%] opacity-0 group-hover:opacity-40'
          }`}
        />
      </a>
    </MagneticWrap>
  )
}
