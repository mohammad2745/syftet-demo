'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { getSimulatedReply, greeting } from '@/lib/assistant-replies'

export type ChatMessage = { id: string; role: 'assistant' | 'user'; text: string }

type AssistantContextValue = {
  messages: ChatMessage[]
  input: string
  setInput: (value: string) => void
  isTyping: boolean
  send: (text: string) => void
  heroInView: boolean
  reportHeroInView: (inView: boolean) => void
  dockMinimized: boolean
  setDockMinimized: (value: boolean) => void
}

const AssistantContext = createContext<AssistantContextValue | null>(null)

export function AssistantProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 'greeting', role: 'assistant', text: greeting }])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [heroInView, setHeroInView] = useState(true)
  const [dockMinimized, setDockMinimized] = useState(false)
  const nextId = useRef(0)
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])

  const send = useCallback((raw: string) => {
    const text = raw.trim()
    if (!text) return
    const id = ++nextId.current
    setMessages((prev) => [...prev, { id: `u-${id}`, role: 'user', text }])
    setInput('')
    setIsTyping(true)
    const timer = window.setTimeout(
      () => {
        setMessages((prev) => [...prev, { id: `a-${id}`, role: 'assistant', text: getSimulatedReply(text) }])
        setIsTyping(false)
      },
      700 + Math.random() * 500,
    )
    timers.current.push(timer)
  }, [])

  const reportHeroInView = useCallback((inView: boolean) => {
    setHeroInView(inView)
    // Re-docking always opens the chat; the user can minimize it again from the docked card.
    if (!inView) setDockMinimized(false)
  }, [])

  const value = useMemo(
    () => ({
      messages,
      input,
      setInput,
      isTyping,
      send,
      heroInView,
      reportHeroInView,
      dockMinimized,
      setDockMinimized,
    }),
    [messages, input, isTyping, send, heroInView, reportHeroInView, dockMinimized],
  )

  return <AssistantContext.Provider value={value}>{children}</AssistantContext.Provider>
}

export function useAssistant() {
  const context = useContext(AssistantContext)
  if (!context) throw new Error('useAssistant must be used within AssistantProvider')
  return context
}
