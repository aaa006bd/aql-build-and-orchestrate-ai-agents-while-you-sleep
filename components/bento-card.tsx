"use client"

import type { MouseEvent, ReactNode } from "react"
import { useEffect, useRef, useState } from "react"

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true)
      },
      { threshold },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

type BentoGridProps = {
  children: ReactNode
  className?: string
}

export function BentoGrid({ children, className = "" }: BentoGridProps) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const element = event.currentTarget
    const rect = element.getBoundingClientRect()

    element.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`)
    element.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`)
  }

  return (
    <div className={className} onMouseMove={handleMouseMove}>
      {children}
    </div>
  )
}

type BentoCardProps = {
  children: ReactNode
  className?: string
  delay?: number
}

export function BentoCard({ children, className = "", delay = 0 }: BentoCardProps) {
  const { ref, inView } = useInView(0.1)

  return (
    <div
      ref={ref}
      className={`group relative rounded-2xl border border-black/[0.07] bg-white overflow-hidden transition-all duration-700 hover:border-black/[0.15] hover:bg-[#fafaf8] ${className}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms, border-color 0.3s ease, background-color 0.3s ease`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(0,0,0,0.03), transparent 60%)",
        }}
      />
      {children}
    </div>
  )
}
