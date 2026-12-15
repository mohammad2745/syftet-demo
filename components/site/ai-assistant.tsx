'use client'

import { Send, Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const suggestions = ['What services does Syftet offer?', 'How does a project start?', 'Do you build AI solutions?']

export function AiAssistant() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <div
          id="ai-assistant-panel"
          role="dialog"
          aria-label="AI Assistant"
          className="flex w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl shadow-foreground/10 animate-in fade-in slide-in-from-bottom-2 duration-200 motion-reduce:animate-none"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="text-sm font-semibold">Syftet AI Assistant</span>
                <span className="text-xs text-muted-foreground">AI · Preview</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI Assistant"
              className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-surface hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <div className="flex flex-col gap-4 p-4">
            <p className="rounded-xl bg-surface p-3 text-sm leading-relaxed">
              {"Hi! I'm an AI assistant. I'm not connected yet — answers will be available soon. A person from our team can always help via the contact page."}
            </p>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-muted-foreground">Suggested questions</span>
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled
                  className="rounded-lg border border-border px-3 py-2 text-left text-sm text-foreground/80 disabled:cursor-not-allowed"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 border-t border-border p-3">
            <label htmlFor="ai-input" className="sr-only">
              Message the AI Assistant
            </label>
            <input
              id="ai-input"
              disabled
              placeholder="Coming soon…"
              className="h-10 flex-1 rounded-full border border-input bg-background px-4 text-sm disabled:cursor-not-allowed"
            />
            <button
              type="button"
              disabled
              aria-label="Send message"
              className="inline-flex size-10 items-center justify-center rounded-full bg-primary/40 text-primary-foreground"
            >
              <Send className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <div className="group relative">
        <span
          role="tooltip"
          id="ai-assistant-tooltip"
          className="pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 translate-x-1 rounded-lg bg-foreground px-3 py-1.5 text-sm font-medium whitespace-nowrap text-background opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 group-has-focus-visible:translate-x-0 group-has-focus-visible:opacity-100"
        >
          AI Assistant
        </span>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="AI Assistant"
          aria-describedby="ai-assistant-tooltip"
          aria-expanded={open}
          aria-controls="ai-assistant-panel"
          className={cn(
            'relative inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl hover:shadow-primary/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none',
          )}
        >
          {open ? (
            <X className="size-6" aria-hidden="true" />
          ) : (
            <Sparkles className="size-6 transition-transform duration-300 group-hover:rotate-12" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  )
}
