export const quickPrompts = [
  'Scope a custom software project',
  'Explore AI & automation',
  'View FinTech & enterprise work',
  'Book a consultation',
] as const

export const greeting =
  "Hi, I'm Syftet AI. I can help you scope a project, explain how we approach AI integration, or point you to relevant work. What are you working on?"

const replies: { match: RegExp; text: string }[] = [
  {
    match: /book|consult|call|meet|contact|talk|price|pricing|cost|quote|budget/i,
    text: 'Happy to set that up. A free consultation is a 30-minute call with an engineer and a delivery lead — no sales deck. Use "Start a project" at the top of the page and share a line about your idea; the team replies with suggested times.',
  },
  {
    match: /fintech|bank|enterprise|work|portfolio|case|client|example/i,
    text: 'We build for banking & FinTech teams as well as enterprise and consumer products — think secure portals, payments flows and internal platforms that integrate with core systems. The Work section below shows featured projects; full case studies with client-approved outcomes are being prepared.',
  },
  {
    match: /\bai\b|automat|machine|ml|llm|chatbot|intelligen|predict/i,
    text: 'Our AI work is practical: document intelligence (extracting data from forms and contracts), conversational assistants grounded in your own knowledge, workflow automation, and predictive insight on operational data. We usually start with one narrow, measurable use case before scaling.',
  },
  {
    match: /scope|custom|software|project|build|app|platform|mvp|web|mobile/i,
    text: "Great — to scope it well we'd want to know three things: what the software must do, who will use it, and which systems it needs to connect to. From there we run a short discovery to agree on scope, a delivery plan and a realistic estimate. What's the main problem you're solving?",
  },
]

export function getSimulatedReply(input: string) {
  return (
    replies.find((reply) => reply.match.test(input))?.text ??
    "Thanks for the detail. A Syftet engineer can give you a precise answer on that — in the meantime, I can help you scope a project, explain our AI approach, or point you to relevant work."
  )
}
