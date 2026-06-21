import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SOCIAL_LINKS = [
  { label: 'GitHub', value: 'github.com/sutejreddy356', href: 'https://github.com/sutejreddy356' },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/sutej-reddy-2b06a83a8',
    href: 'https://www.linkedin.com/in/sutej-reddy-2b06a83a8/',
  },
  { label: 'Email', value: 'kothasutej@gmail.com', href: 'mailto:kothasutej@gmail.com' },
  { label: 'Phone', value: '+91 9392060730', href: 'tel:+919392060730' },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'top 35%',
          toggleActions: 'play none none none',
        },
      })
      tl.fromTo('.contact-label', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
        .fromTo('.contact-headline', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power4.out' }, '-=0.3')
        .fromTo('.contact-sub', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.3')
        .fromTo('.social-item', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power3.out' }, '-=0.2')
        .fromTo('.contact-form-wrap', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out' }, '-=0.3')
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const mailtoLink = `mailto:kothasutej@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(formData.name)}&body=Name: ${encodeURIComponent(formData.name)}%0AEmail: ${encodeURIComponent(formData.email)}%0APhone: ${encodeURIComponent(formData.phone)}%0A%0A${encodeURIComponent(formData.message)}`
    window.open(mailtoLink, '_blank')
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={sectionRef} className="relative section-padding overflow-hidden">
      <div className="section-container">
        <div className="contact-label section-label" style={{ opacity: 0 }}>
          <span>CONTACT</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* ─── LEFT SIDE ─── */}
          <div>
            <h2
              className="contact-headline font-[var(--font-display)] text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-[0.9] text-[var(--color-text)] tracking-tight"
              style={{ opacity: 0 }}
            >
              Let's Build
              <br />
              <span className="italic font-normal text-[var(--color-text-dim)]">Something</span>
              <br />
              Meaningful.
            </h2>

            <p
              className="contact-sub mt-8 text-sm text-[var(--color-text-muted)] font-light leading-relaxed max-w-sm"
              style={{ opacity: 0 }}
            >
              Interested in AI, Machine Learning, Full Stack Development or collaboration opportunities?
              Let's connect.
            </p>

            {/* Social Links */}
            <div className="mt-10 space-y-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="social-item group flex items-center justify-between border-b border-[var(--color-border)] pb-4 hover:border-[var(--color-border-hover)] transition-all duration-500"
                  style={{ opacity: 0 }}
                >
                  <div>
                    <span className="text-[10px] tracking-[0.25em] uppercase text-[var(--color-text-dim)]">
                      {link.label}
                    </span>
                    <p className="mt-1 text-sm text-[var(--color-text-muted)] group-hover:text-[var(--color-text)] transition-colors duration-300">
                      {link.value}
                    </p>
                  </div>
                  <span className="text-[var(--color-text-dim)] group-hover:text-[var(--color-text)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 text-lg">
                    ↗
                  </span>
                </a>
              ))}
            </div>

            {/* Location */}
            <div className="mt-8">
              <span className="text-[10px] tracking-[0.25em] uppercase text-[var(--color-text-dim)]">Location</span>
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">Hyderabad, India</p>
            </div>

            {/* Resume Download */}
            <div className="mt-8">
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-3 text-[10px] tracking-[0.15em] uppercase px-6 py-3 rounded-full text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-text)]/80 transition-all duration-500"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download Resume
              </a>
            </div>
          </div>

          {/* ─── RIGHT SIDE: Black Contact Form ─── */}
          <div className="contact-form-wrap" style={{ opacity: 0 }}>
            <div className="dark-card p-8 md:p-10">
              <h3 className="text-lg md:text-xl font-semibold text-white mb-8">Send a Message</h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <p className="text-white/70 text-sm">Message sent successfully!</p>
                  <p className="text-white/40 text-xs mt-2">I'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-[9px] tracking-[0.25em] uppercase text-white/30 block mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] tracking-[0.25em] uppercase text-white/30 block mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] tracking-[0.25em] uppercase text-white/30 block mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] tracking-[0.25em] uppercase text-white/30 block mb-2">
                      Project Description
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Tell me about your project..."
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all duration-300 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-white text-[var(--card-dark-bg)] text-xs tracking-[0.2em] uppercase font-semibold py-4 rounded-xl hover:bg-white/90 hover:shadow-[0_8px_32px_rgba(255,255,255,0.1)] transition-all duration-400"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* ─── FOOTER ─── */}
        <footer className="mt-32 pt-12 border-t border-[var(--color-border)]">
          <div className="grid md:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="md:col-span-2">
              <h3 className="font-[var(--font-display)] text-lg font-bold text-[var(--color-text)]">
                KOTHA SUTEJ REDDY
              </h3>
              <p className="mt-2 text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-dim)] leading-relaxed">
                AI Engineer · Full Stack Developer · Machine Learning Enthusiast
              </p>
              {/* Resume button in footer */}
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 mt-6 text-[10px] tracking-[0.15em] uppercase px-5 py-2.5 rounded-full text-[var(--color-bg)] bg-[var(--color-accent)] hover:bg-[var(--color-text)]/80 transition-all duration-500"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Resume
              </a>
            </div>

            {/* Quick Links */}
            <div>
              <span className="text-[9px] tracking-[0.3em] uppercase text-[var(--color-text-dim)]">Navigate</span>
              <div className="mt-3 space-y-2">
                <a href="#about" className="block text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-300">
                  About
                </a>
                <a href="#projects" className="block text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-300">
                  Projects
                </a>
                <a href="#certifications" className="block text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-300">
                  Certifications
                </a>
                <a href="#contact" className="block text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-300">
                  Contact
                </a>
              </div>
            </div>

            {/* Connect */}
            <div>
              <span className="text-[9px] tracking-[0.3em] uppercase text-[var(--color-text-dim)]">Connect</span>
              <div className="mt-3 space-y-2">
                <a
                  href="https://github.com/sutejreddy356"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-300"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/sutej-reddy-2b06a83a8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-300"
                >
                  LinkedIn
                </a>
                <a href="mailto:kothasutej@gmail.com" className="block text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-300">
                  Email
                </a>
                <a href="tel:+919392060730" className="block text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-300">
                  Phone
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-10 pt-6 border-t border-[var(--color-border)] flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[9px] tracking-[0.25em] uppercase text-[var(--color-text-dim)]/50">
              © {new Date().getFullYear()} KOTHA SUTEJ REDDY. All Rights Reserved.
            </p>
            <a
              href="/resume.pdf"
              download
              className="text-[9px] tracking-[0.25em] uppercase text-[var(--color-text-dim)]/50 hover:text-[var(--color-text)] transition-colors duration-300"
            >
              Download Resume
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
