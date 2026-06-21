import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Marquee({ text, speed = 1, direction = 'normal', className = '' }) {
  const containerRef = useRef(null)
  const innerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const inner = innerRef.current
    if (!container || !inner) return

    const ctx = gsap.context(() => {
      // Horizontal scroll speed based on page scroll
      ScrollTrigger.create({
        trigger: container,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const progress = self.progress
          const xMove = direction === 'reverse' ? progress * 50 : -progress * 50
          gsap.set(inner, { x: `${xMove}%` })
        },
      })
    }, container)

    return () => ctx.revert()
  }, [direction])

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <div
        ref={innerRef}
        className={`flex whitespace-nowrap ${direction === 'reverse' ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ animationDuration: `${30 / speed}s` }}
      >
        <span className="text-[clamp(4rem,10vw,8rem)] font-display font-black uppercase leading-none text-gray-900/5 dark:text-gray-100/5 tracking-tight mx-4">
          {text}
        </span>
        <span className="text-[clamp(4rem,10vw,8rem)] font-display font-black uppercase leading-none text-gray-900/5 dark:text-gray-100/5 tracking-tight mx-4">
          {text}
        </span>
        <span className="text-[clamp(4rem,10vw,8rem)] font-display font-black uppercase leading-none text-gray-900/5 dark:text-gray-100/5 tracking-tight mx-4">
          {text}
        </span>
      </div>
    </div>
  )
}
