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
import aiMlServiceJson from '@/content/services/ai-ml-solutions.json'
import businessAutomationServiceJson from '@/content/services/business-automation.json'
import customSoftwareServiceJson from '@/content/services/custom-software-development.json'
import dataManagementServiceJson from '@/content/services/data-management-business-analysis.json'
import desktopServiceJson from '@/content/services/desktop-application-development.json'
import ecommerceServiceJson from '@/content/services/ecommerce-solutions.json'
import servicesOverviewJson from '@/content/services/index.json'
import iotServiceJson from '@/content/services/iot-services.json'
import maintenanceServiceJson from '@/content/services/maintenance-and-support.json'
import mobileServiceJson from '@/content/services/mobile-app-development.json'
import testingQaServiceJson from '@/content/services/testing-and-qa.json'
import uiUxServiceJson from '@/content/services/ui-ux-design.json'
import webServiceJson from '@/content/services/web-development.json'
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
  ServiceDetailContent,
  ServicesContent,
  ServicesOverviewContent,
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

export const servicesOverviewContent = servicesOverviewJson satisfies ServicesOverviewContent

export const allServices: ServiceDetailContent[] = [
  customSoftwareServiceJson as ServiceDetailContent,
  webServiceJson as ServiceDetailContent,
  mobileServiceJson as ServiceDetailContent,
  desktopServiceJson as ServiceDetailContent,
  uiUxServiceJson as ServiceDetailContent,
  ecommerceServiceJson as ServiceDetailContent,
  businessAutomationServiceJson as ServiceDetailContent,
  dataManagementServiceJson as ServiceDetailContent,
  aiMlServiceJson as ServiceDetailContent,
  iotServiceJson as ServiceDetailContent,
  testingQaServiceJson as ServiceDetailContent,
  maintenanceServiceJson as ServiceDetailContent,
]

const serviceBySlugMap = new Map<string, ServiceDetailContent>(allServices.map((service) => [service.slug, service]))

export function getServiceBySlug(slug: string): ServiceDetailContent | undefined {
  return serviceBySlugMap.get(slug)
}

export function getAllServiceSlugs(): string[] {
  return allServices.map((service) => service.slug)
}

export function getRelatedServices(currentSlug: string, limit = 3): ServiceDetailContent[] {
  const current = serviceBySlugMap.get(currentSlug)
  const sameCategory = allServices.filter((s) => s.slug !== currentSlug && s.category === current?.category)
  const others = allServices.filter((s) => s.slug !== currentSlug && s.category !== current?.category)
  return [...sameCategory, ...others].slice(0, limit)
}

export * from './icons'
export * from './types'
