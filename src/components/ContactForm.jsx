import { useState } from 'react'

const ACCESS_KEY = 'd9749fc3-ee18-41e6-8d0d-c1e811e56769'
const WEB3FORMS_URL = 'https://api.web3forms.com/submit'

const INITIAL_FORM = { name: '', email: '', phone: '', message: '' }

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [fieldErrors, setFieldErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const validate = () => {
    const errors = {}
    if (!formData.name.trim()) {
      errors.name = 'Name is required'
    }
    if (!formData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email'
    }
    if (!formData.message.trim()) {
      errors.message = 'Message is required'
    }
    return errors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear field error on change
    if (fieldErrors[name]) {
      setFieldErrors(({ [name]: _, ...rest }) => rest)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const errors = validate()
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return

    setSubmitting(true)

    try {
      console.log('Submitting contact form...')
      console.log('Form Data:', formData)

      const payload = {
        access_key: ACCESS_KEY,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim(),
        botcheck: '',
        subject: 'New Portfolio Contact Message',
        from_name: 'Kotha Sutej Reddy Portfolio',
        // Enables Reply-To in notification email so user can reply to submitter directly
        replyto: formData.email.trim(),
      }

      const res = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const result = await res.json()
      console.log('Web3Forms Response:', result)

      if (result.success === true) {
        setSubmitted(true)
        setFormData(INITIAL_FORM)
      } else {
        setError(result.message || 'Submission failed. Please try again.')
      }
    } catch (error) {
      console.error('Web3Forms Error:', error)
      setError(error.message || 'Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 rounded-full bg-white/[0.06] flex items-center justify-center mx-auto mb-6">
          <svg className="w-7 h-7 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-white/90 text-sm font-medium leading-relaxed">
          Thank you for your message.
        </p>
        <p className="text-white/60 text-sm font-light leading-relaxed mt-1">
          I will get back to you soon.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="text-[9px] tracking-[0.25em] uppercase text-white/30 block mb-2">
          Name <span className="text-white/20">*</span>
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          className={`w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:bg-white/[0.06] transition-all duration-300 ${
            fieldErrors.name ? 'border-red-500/50 focus:border-red-400' : 'border-white/10 focus:border-white/30'
          }`}
        />
        {fieldErrors.name && (
          <p className="mt-1.5 text-[10px] text-red-400/80 tracking-wide">{fieldErrors.name}</p>
        )}
      </div>

      <div>
        <label className="text-[9px] tracking-[0.25em] uppercase text-white/30 block mb-2">
          Email <span className="text-white/20">*</span>
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          className={`w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:bg-white/[0.06] transition-all duration-300 ${
            fieldErrors.email ? 'border-red-500/50 focus:border-red-400' : 'border-white/10 focus:border-white/30'
          }`}
        />
        {fieldErrors.email && (
          <p className="mt-1.5 text-[10px] text-red-400/80 tracking-wide">{fieldErrors.email}</p>
        )}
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
          Message <span className="text-white/20">*</span>
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          placeholder="Tell me about your project..."
          className={`w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:bg-white/[0.06] transition-all duration-300 resize-none ${
            fieldErrors.message ? 'border-red-500/50 focus:border-red-400' : 'border-white/10 focus:border-white/30'
          }`}
        />
        {fieldErrors.message && (
          <p className="mt-1.5 text-[10px] text-red-400/80 tracking-wide">{fieldErrors.message}</p>
        )}
      </div>

      {/* Global error banner */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
          <p className="text-[11px] text-red-400/90 text-center">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-white text-[var(--card-dark-bg)] text-xs tracking-[0.2em] uppercase font-semibold py-4 rounded-xl hover:bg-white/90 hover:shadow-[0_8px_32px_rgba(255,255,255,0.1)] transition-all duration-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
      >
        {submitting ? (
          <>
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Sending...
          </>
        ) : (
          'Send Message'
        )}
      </button>
    </form>
  )
}
