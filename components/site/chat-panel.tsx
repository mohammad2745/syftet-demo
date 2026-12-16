'use client'

import { ArrowUp, Minus, Sparkles, X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import { quickPrompts } from '@/lib/assistant-replies'
import { assistantContent } from '@/lib/content'
import { cn } from '@/lib/utils'
import { useAssistant } from './assistant-context'

type ChatPanelProps = {
  variant: 'hero' | 'docked'
  onClose?: () => void
  closeMode?: 'minimize' | 'close'
  inputRef?: React.Ref<HTMLInputElement>
  className?: string
}

export function ChatPanel({ variant, onClose, closeMode = 'minimize', inputRef, className }: ChatPanelProps) {
  const { messages, input, setInput, isTyping, send } = useAssistant()
  const threadRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const inputId = useId()
  const isHero = variant === 'hero'
  const hasUserMessages = messages.some((m) => m.role === 'user')
  const showChips = isHero || !hasUserMessages

  useEffect(() => {
    const thread = threadRef.current
    if (thread) thread.scrollTo({ top: thread.scrollHeight, behavior: 'smooth' })
  }, [messages.length, isTyping])

  const CloseIcon = closeMode === 'close' ? X : Minus

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'flex h-full min-h-0 w-full flex-col overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground',
        className,
      )}
    >
      <header
        className={cn('flex items-start gap-3 border-b border-border', isHero ? 'px-4 py-4 md:px-5' : 'px-4 py-3')}
      >
        <span
          className={cn(
            'inline-flex shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground',
            isHero ? 'size-10' : 'size-8',
          )}
        >
          <Sparkles className={isHero ? 'size-5' : 'size-4'} aria-hidden="true" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h2
            id={titleId}
            className={cn('font-semibold tracking-tight text-foreground', isHero ? 'text-base md:text-lg' : 'text-sm')}
          >
            {isHero ? assistantContent.heroTitle : assistantContent.dockedTitle}
          </h2>
          <p className="truncate text-xs leading-relaxed text-muted-foreground md:text-sm md:whitespace-normal">
            {isHero ? assistantContent.heroSubtitle : assistantContent.dockedSubtitle}
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={closeMode === 'close' ? 'Close Syftet AI chat' : 'Minimize Syftet AI chat'}
            className="-mr-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <CloseIcon className="size-4" aria-hidden="true" />
          </button>
        )}
      </header>

      <div
        ref={threadRef}
        role="log"
        aria-live="polite"
        aria-label="Conversation"
        className={cn('flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain', isHero ? 'p-4 md:p-5' : 'p-4')}
      >
        {messages.map((message) => (
          <p
            key={message.id}
            className={cn(
              'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed text-pretty',
              message.role === 'user'
                ? 'self-end rounded-br-md bg-primary text-primary-foreground'
                : 'self-start rounded-bl-md bg-surface text-foreground',
            )}
          >
            <span className="sr-only">{message.role === 'user' ? 'You: ' : 'Syftet AI: '}</span>
            {message.text}
          </p>
        ))}
        {isTyping && (
          <span className="inline-flex items-center gap-1 self-start rounded-2xl rounded-bl-md bg-surface px-3.5 py-3">
            <span className="sr-only">Syftet AI is typing</span>
            {[0, 150, 300].map((delay) => (
              <span
                key={delay}
                aria-hidden="true"
                style={{ animationDelay: `${delay}ms` }}
                className="size-1.5 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none"
              />
            ))}
          </span>
        )}
      </div>

      {showChips && (
        <div
          className={cn(
            'flex gap-2 px-4 pb-3',
            isHero ? 'flex-wrap md:px-5' : 'overflow-x-auto [scrollbar-width:none]',
          )}
          aria-label="Suggested questions"
          role="group"
        >
          {quickPrompts.map((prompt, index) => (
            <button
              key={prompt}
              type="button"
              onClick={() => send(prompt)}
              disabled={isTyping}
              className={cn(
                'shrink-0 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium whitespace-nowrap text-foreground transition-colors hover:border-primary/50 hover:bg-accent hover:text-accent-foreground disabled:opacity-50 md:text-sm',
                isHero && index === 3 && 'hidden md:inline-flex',
              )}
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!isTyping) send(input)
        }}
        className="flex items-center gap-2 border-t border-border bg-popover p-3"
      >
        <label htmlFor={inputId} className="sr-only">
          Message Syftet AI
        </label>
        <input
          id={inputId}
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.nativeEvent.isComposing || e.keyCode === 229)) e.preventDefault()
          }}
          autoComplete="off"
          maxLength={500}
          placeholder={assistantContent.placeholder}
          className="h-11 min-w-0 flex-1 rounded-full border border-input bg-background px-4 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 md:text-sm"
        />
        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          aria-label="Send message"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </button>
      </form>
      <p className="sr-only">Responses in this preview are simulated.</p>
    </section>
  )
}
