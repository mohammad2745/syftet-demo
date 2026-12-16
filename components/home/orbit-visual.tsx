'use client'

import { useEffect, useRef } from 'react'
import { useAssistant } from '@/components/site/assistant-context'
import { ChatPanel } from '@/components/site/chat-panel'
import { cn } from '@/lib/utils'

const DOCK_RATIO = 0.35

export function HeroChatStage() {
  const slotRef = useRef<HTMLDivElement>(null)
  const { heroInView, reportHeroInView } = useAssistant()

  useEffect(() => {
    const slot = slotRef.current
    if (!slot) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        const scrolledPast = entry.boundingClientRect.top < 0 && entry.intersectionRatio < DOCK_RATIO
        reportHeroInView(!scrolledPast)
      },
      { threshold: [0, DOCK_RATIO, 0.6, 1] },
    )
    observer.observe(slot)
    return () => {
      observer.disconnect()
      reportHeroInView(true)
    }
  }, [reportHeroInView])

  return (
    <div
      ref={slotRef}
      className="h-[420px] w-full rounded-3xl border border-border bg-accent/60 p-2 sm:p-3 lg:h-[540px] lg:p-4"
    >
      <ChatPanel
        variant="hero"
        className={cn(
          'shadow-xl shadow-primary/10 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none',
          heroInView ? 'scale-100 opacity-100' : 'scale-[0.97] opacity-40',
        )}
      />
    </div>
  )
}
