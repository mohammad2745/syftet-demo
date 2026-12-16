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
import bankingIndustryJson from '@/content/industries/banking-fintech.json'
import ecommerceIndustryJson from '@/content/industries/ecommerce-rentals.json'
import edtechIndustryJson from '@/content/industries/edtech-learning.json'
import mediaIndustryJson from '@/content/industries/entertainment-media.json'
import govIndustryJson from '@/content/industries/government-security.json'
import industriesOverviewJson from '@/content/industries/index.json'
import saasIndustryJson from '@/content/industries/saas-enterprise.json'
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
import armoiarWorkJson from '@/content/work/armoiar.json'
import beeprentalsWorkJson from '@/content/work/beeprentals.json'
import bequentWorkJson from '@/content/work/bequent.json'
import bnvNavyWorkJson from '@/content/work/bnv-navy.json'
import boxgiverWorkJson from '@/content/work/boxgiver.json'
import dailyIslamWorkJson from '@/content/work/daily-islam.json'
import workOverviewJson from '@/content/work/index.json'
import instructoryWorkJson from '@/content/work/instructory.json'
import inweWorkJson from '@/content/work/inwe.json'
import bankingWorkJson from '@/content/work/islami-bank-modhumoti-bank.json'
import lienexPosWorkJson from '@/content/work/lienex-pos.json'
import lobsterWorkJson from '@/content/work/lobster-tail-seafood.json'
import myWelcomeWorkJson from '@/content/work/my-welcome-app.json'
import myoldtimerWorkJson from '@/content/work/myoldtimer.json'
import oneTouchWorkJson from '@/content/work/one-touch.json'
import pianomeWorkJson from '@/content/work/pianome.json'
import silvrbackWorkJson from '@/content/work/silvrback.json'
import tracproWorkJson from '@/content/work/tracpro.json'
import tripTicketWorkJson from '@/content/work/trip-ticket.json'
import welcomeAusWorkJson from '@/content/work/welcome-to-australia.json'
import type {
  AiLabContent,
  AssistantContent,
  FinalCtaContent,
  HeroContent,
  HomeContent,
  IndustriesContent,
  IndustriesOverviewContent,
  IndustryDetailContent,
  PortfolioContent,
  ProcessContent,
  ServiceDetailContent,
  ServicesContent,
  ServicesOverviewContent,
  SiteContent,
  TechStackContent,
  TestimonialsContent,
  WhySyftetContent,
  WorkCaseStudyContent,
  WorkOverviewContent,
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

export const industriesOverviewContent = industriesOverviewJson satisfies IndustriesOverviewContent

export const allIndustries: IndustryDetailContent[] = [
  bankingIndustryJson as IndustryDetailContent,
  edtechIndustryJson as IndustryDetailContent,
  saasIndustryJson as IndustryDetailContent,
  ecommerceIndustryJson as IndustryDetailContent,
  mediaIndustryJson as IndustryDetailContent,
  govIndustryJson as IndustryDetailContent,
]

const industryBySlugMap = new Map<string, IndustryDetailContent>(
  allIndustries.map((industry) => [industry.slug, industry]),
)

export function getIndustryBySlug(slug: string): IndustryDetailContent | undefined {
  return industryBySlugMap.get(slug)
}

export function getAllIndustrySlugs(): string[] {
  return allIndustries.map((industry) => industry.slug)
}

export function getRelatedIndustries(currentSlug: string, limit = 3): IndustryDetailContent[] {
  return allIndustries.filter((industry) => industry.slug !== currentSlug).slice(0, limit)
}

export const workOverviewContent = workOverviewJson satisfies WorkOverviewContent

export const allWorkCaseStudies: WorkCaseStudyContent[] = [
  bankingWorkJson as WorkCaseStudyContent,
  pianomeWorkJson as WorkCaseStudyContent,
  tracproWorkJson as WorkCaseStudyContent,
  instructoryWorkJson as WorkCaseStudyContent,
  dailyIslamWorkJson as WorkCaseStudyContent,
  lienexPosWorkJson as WorkCaseStudyContent,
  bequentWorkJson as WorkCaseStudyContent,
  bnvNavyWorkJson as WorkCaseStudyContent,
  myWelcomeWorkJson as WorkCaseStudyContent,
  welcomeAusWorkJson as WorkCaseStudyContent,
  lobsterWorkJson as WorkCaseStudyContent,
  inweWorkJson as WorkCaseStudyContent,
  tripTicketWorkJson as WorkCaseStudyContent,
  armoiarWorkJson as WorkCaseStudyContent,
  silvrbackWorkJson as WorkCaseStudyContent,
  boxgiverWorkJson as WorkCaseStudyContent,
  beeprentalsWorkJson as WorkCaseStudyContent,
  myoldtimerWorkJson as WorkCaseStudyContent,
  oneTouchWorkJson as WorkCaseStudyContent,
]

const workBySlugMap = new Map<string, WorkCaseStudyContent>(allWorkCaseStudies.map((work) => [work.slug, work]))

export function getWorkBySlug(slug: string): WorkCaseStudyContent | undefined {
  return workBySlugMap.get(slug)
}

export function getAllWorkSlugs(): string[] {
  return allWorkCaseStudies.map((work) => work.slug)
}

export function getRelatedWork(currentSlug: string, limit = 3): WorkCaseStudyContent[] {
  return allWorkCaseStudies.filter((work) => work.slug !== currentSlug).slice(0, limit)
}

export * from './icons'
export * from './types'
