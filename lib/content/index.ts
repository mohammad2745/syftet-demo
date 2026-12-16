import assistantJson from '@/content/assistant.json'
import aiLabJson from '@/content/home/ai-lab.json'
import finalCtaJson from '@/content/home/final-cta.json'
import heroJson from '@/content/home/hero.json'
import industriesJson from '@/content/home/industries.json'
import portfolioJson from '@/content/home/portfolio.json'
import processJson from '@/content/home/process.json'
import servicesJson from '@/content/home/services.json'
import techStackJson from '@/content/home/tech-stack.json'
import testimonialsJson from '@/content/home/testimonials.json'
import whySyftetJson from '@/content/home/why-syftet.json'
import siteJson from '@/content/site.json'
import type {
  AiLabContent,
  AssistantContent,
  FinalCtaContent,
  HeroContent,
  HomeContent,
  IndustriesContent,
  PortfolioContent,
  ProcessContent,
  ServicesContent,
  SiteContent,
  TechStackContent,
  TestimonialsContent,
  WhySyftetContent,
} from './types'

export const siteContent = siteJson satisfies SiteContent
export const assistantContent = assistantJson satisfies AssistantContent

export const homeContent: HomeContent = {
  hero: heroJson satisfies HeroContent,
  services: servicesJson as ServicesContent,
  portfolio: portfolioJson satisfies PortfolioContent,
  industries: industriesJson as IndustriesContent,
  aiLab: aiLabJson as AiLabContent,
  whySyftet: whySyftetJson satisfies WhySyftetContent,
  techStack: techStackJson satisfies TechStackContent,
  testimonials: testimonialsJson as TestimonialsContent,
  process: processJson satisfies ProcessContent,
  finalCta: finalCtaJson satisfies FinalCtaContent,
}

export * from './icons'
export * from './types'
