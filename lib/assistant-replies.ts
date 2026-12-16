import { assistantContent } from '@/lib/content'

export const quickPrompts = assistantContent.quickPrompts
export const greeting = assistantContent.greeting

const compiledReplies = assistantContent.replies.map((rule) => ({
  match: new RegExp(rule.keywords.join('|'), 'i'),
  text: rule.text,
}))

export function getSimulatedReply(input: string) {
  return compiledReplies.find((reply) => reply.match.test(input))?.text ?? assistantContent.fallbackReply
}
