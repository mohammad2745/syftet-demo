'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import type { ClientLogo } from '@/lib/content/types'

const AUTO_ADVANCE_MS = 2800

function useVisibleCount() {
  const [visible, setVisible] = useState(5)

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setVisible(2)
      else if (window.innerWidth < 1024) setVisible(3)
      else setVisible(5)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return visible
}

function ClientCard({ client }: { client: ClientLogo }) {
  const isExternal = client.href.startsWith('http')

  const inner = client.src ? (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1.5">
      <Image
        src={client.src}
        alt={client.name}
        width={client.w ?? 320}
        height={client.h ?? 120}
        className="max-h-11 w-auto max-w-[150px] object-contain opacity-95 transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center gap-1 text-center">
      <span className="font-heading text-base font-bold tracking-tight text-white transition-colors group-hover:text-primary">
        {client.name}
      </span>
      {client.sector && (
        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">{client.sector}</span>
      )}
    </div>
  )

  const cardClass =
    'group flex h-24 w-full items-center justify-center rounded-2xl border border-slate-800/80 bg-[#111827] px-5 py-3 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/60 dark:border-border dark:bg-card'

  if (isExternal) {
    return (
      <a href={client.href} target="_blank" rel="noopener noreferrer" aria-label={client.name} className={cardClass}>
        {inner}
      </a>
    )
  }

  return (
    <Link href={client.href} scroll={true} aria-label={client.name} className={cardClass}>
      {inner}
    </Link>
  )
}

export function ClientLogoSlider({ clients, label }: { clients: ClientLogo[]; label?: string }) {
  const visibleCount = useVisibleCount()
  const [index, setIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(true)
  const [paused, setPaused] = useState(false)

  const total = clients.length
  const canSlide = total > visibleCount
  // Append the first `visibleCount` items at the end so stepping one-by-one loops seamlessly.
  const slides = canSlide ? [...clients, ...clients.slice(0, visibleCount)] : clients

  const stepNext = useCallback(() => {
    if (!canSlide) return
    setIsTransitioning(true)
    setIndex((prev) => prev + 1)
  }, [canSlide])

  const stepPrev = useCallback(() => {
    if (!canSlide) return
    if (index === 0) {
      setIsTransitioning(false)
      setIndex(total)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true)
          setIndex(total - 1)
        })
      })
      return
    }
    setIsTransitioning(true)
    setIndex((prev) => prev - 1)
  }, [canSlide, index, total])

  // Seamlessly snap back to index 0 after sliding onto the cloned tail.
  const handleTransitionEnd = () => {
    if (index >= total) {
      setIsTransitioning(false)
      setIndex(0)
    }
  }

  // Re-enable CSS transition on the frame after an instant wrap-around reset.
  useEffect(() => {
    if (isTransitioning) return
    const id = requestAnimationFrame(() => setIsTransitioning(true))
    return () => cancelAnimationFrame(id)
  }, [isTransitioning])

  // Auto-advance one client at a time, respecting prefers-reduced-motion and hover/focus pause.
  useEffect(() => {
    if (!canSlide || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(stepNext, AUTO_ADVANCE_MS)
    return () => window.clearInterval(timer)
  }, [canSlide, paused, stepNext])

  const normalizedStart = (index % total) + 1

  return (
    <div
      className="flex flex-col gap-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        {label ? (
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
        ) : (
          <span />
        )}
        {canSlide && (
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-muted-foreground">
              {String(normalizedStart).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={stepPrev}
              aria-label="Previous client"
              className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={stepNext}
              aria-label="Next client"
              className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div className="overflow-hidden" role="region" aria-roledescription="carousel" aria-label="Syftet clients">
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex ${isTransitioning ? 'transition-transform duration-500 ease-out motion-reduce:transition-none' : ''}`}
          style={{
            transform: `translate3d(-${(index * 100) / visibleCount}%, 0, 0)`,
          }}
        >
          {slides.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              aria-hidden={i >= total ? true : undefined}
              className="shrink-0 px-2"
              style={{ width: `${100 / visibleCount}%` }}
            >
              <ClientCard client={client} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
