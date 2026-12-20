import { useEffect, useState } from 'react'
import { references } from '../data/references.js'

const slideDuration = 7000
const controlClass = 'flex min-h-10 items-center justify-center rounded-md px-2 font-semibold text-teal-800 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy'

export default function ReferenceSlider() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const isPaused = hovered || focused

  useEffect(() => {
    if (isPaused) return

    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % references.length)
    }, slideDuration)

    return () => window.clearTimeout(timer)
  }, [activeIndex, isPaused])

  function moveSlide(direction) {
    setActiveIndex((index) => (index + direction + references.length) % references.length)
  }

  return (
    <section aria-label="Referensi" className="max-w-2xl text-sm leading-relaxed text-slate-700">
      <div className="mb-1 flex items-center justify-between gap-3">
        <h2 className="font-semibold text-brand-navy">Referensi</h2>
      </div>
      <div
        aria-live={isPaused ? 'polite' : 'off'}
        className="grid overflow-hidden p-1"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {references.map(({ title, url }, index) => (
          <a
            key={url}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-hidden={index !== activeIndex}
            tabIndex={index === activeIndex ? 0 : -1}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={`col-start-1 row-start-1 self-start rounded-sm text-teal-800 underline underline-offset-4 hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy ${index === activeIndex ? 'motion-safe:animate-reference-enter' : 'hidden'}`}
          >
            {title}
            <span aria-hidden="true"> ↗</span>
            <span className="sr-only"> (dibuka di tab baru)</span>
          </a>
        ))}
      </div>
      <div className="flex items-center gap-1">
        <button type="button" aria-label="Referensi sebelumnya" onClick={() => moveSlide(-1)} className={`${controlClass} min-w-10 text-xl`}>
          <span aria-hidden="true">‹</span>
        </button>
        <span className="tabular-nums text-xs text-slate-600">{activeIndex + 1} / {references.length}</span>
        <button type="button" aria-label="Referensi berikutnya" onClick={() => moveSlide(1)} className={`${controlClass} min-w-10 text-xl`}>
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </section>
  )
}
