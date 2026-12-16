export type IconName =
  | 'Bot'
  | 'Building2'
  | 'Code2'
  | 'Cpu'
  | 'Database'
  | 'FileSearch'
  | 'Globe'
  | 'GraduationCap'
  | 'Headphones'
  | 'HeartPulse'
  | 'Landmark'
  | 'Layers'
  | 'LifeBuoy'
  | 'LineChart'
  | 'Monitor'
  | 'PenTool'
  | 'Shield'
  | 'ShieldCheck'
  | 'ShoppingBag'
  | 'Smartphone'
  | 'Truck'
  | 'UserCheck'
  | 'Workflow'

export interface LinkItem {
  label: string
  href: string
}

export interface ServiceGroup {
  title: string
  links: LinkItem[]
}

export interface FooterColumn {
  title: string
  links: LinkItem[]
}

export interface OfficeLocation {
  country: string
  address: string
}

export interface ClientLogo {
  name: string
  sector?: string
  src?: string
  href: string
  w?: number
  h?: number
}

export interface SiteContent {
  metadata: {
    title: string
    description: string
  }
  brand: {
    name: string
    wordmark: string
    tagline: string
    copyright: string
  }
  contact: {
    primaryEmail: string
    businessEmail: string
    phones: {
      region: string
      number: string
    }[]
  }
  navigation: {
    navItems: LinkItem[]
    serviceGroups: ServiceGroup[]
    cta: LinkItem
  }
  footer: {
    columns: FooterColumn[]
    socials: LinkItem[]
    legal: LinkItem[]
  }
  offices: OfficeLocation[]
  clients: ClientLogo[]
}

export interface AssistantReplyRule {
  keywords: string[]
  text: string
}

export interface AssistantContent {
  heroTitle: string
  heroSubtitle: string
  dockedTitle: string
  dockedSubtitle: string
  placeholder: string
  greeting: string
  quickPrompts: string[]
  replies: AssistantReplyRule[]
  fallbackReply: string
}

export interface HeroContent {
  badge: string
  headline: string
  headlineHighlight: string
  description: string
  primaryCta: LinkItem
  secondaryCta: LinkItem
  facts: {
    label: string
    value: string
  }[]
}

export interface ServiceItem {
  icon: IconName
  title: string
  outcome: string
  body: string
  href: string
}

export interface ServicesContent {
  eyebrow: string
  title: string
  description: string
  cta: LinkItem
  items: ServiceItem[]
}

export interface PortfolioProject {
  client: string
  sector: string
  title: string
  summary: string
  badge: string
  outcomeTag: string
  image: string
  href: string
  featured?: boolean
}

export interface PortfolioContent {
  eyebrow: string
  title: string
  description: string
  cta: LinkItem
  items: PortfolioProject[]
}

export interface IndustryItem {
  icon: IconName
  name: string
  note: string
  image: string
  href: string
}

export interface IndustriesContent {
  eyebrow: string
  title: string
  description: string
  footnote?: string
  items: IndustryItem[]
}

export interface AiLabContent {
  eyebrow: string
  title: string
  description: string
  cta: LinkItem
  capabilities: {
    icon: IconName
    title: string
    body: string
  }[]
  demoCard: {
    cardLabel: string
    statusBadge: string
    title: string
    boundaries: {
      icon: IconName
      label: string
      value: string
    }[]
    caption: string
  }
}

export interface WhySyftetContent {
  eyebrow: string
  title: string
  description?: string
  items: {
    title: string
    body: string
  }[]
}

export interface TechStackGroup {
  group: string
  items: string[]
}

export interface TechStackContent {
  eyebrow: string
  title: string
  description: string
  groups: TechStackGroup[]
}

export interface PublishedTestimonial {
  status: 'published'
  quote: string
  author: string
  role: string
  company: string
}

export interface PendingTestimonial {
  status: 'pending'
  slot: string
  badgeText?: string
}

export type TestimonialItem = PublishedTestimonial | PendingTestimonial

export interface TestimonialsContent {
  eyebrow: string
  title: string
  description: string
  clientsLabel?: string
  items: TestimonialItem[]
}

export interface ProcessContent {
  eyebrow: string
  title: string
  description: string
  steps: {
    title: string
    body: string
  }[]
}

export interface FinalCtaContent {
  title: string
  description: string
  primaryCta: LinkItem
  secondaryCta: LinkItem
}

export interface HomeContent {
  hero: HeroContent
  services: ServicesContent
  portfolio: PortfolioContent
  industries: IndustriesContent
  aiLab: AiLabContent
  whySyftet: WhySyftetContent
  techStack: TechStackContent
  testimonials: TestimonialsContent
  process: ProcessContent
  finalCta: FinalCtaContent
}

export interface ServiceDetailContent {
  slug: string
  category: string
  icon: IconName
  title: string
  shortTitle: string
  outcome: string
  eyebrow: string
  headline: string
  description: string
  seo: {
    title: string
    description: string
  }
  highlights: {
    label: string
    value: string
  }[]
  capabilitiesTitle: string
  capabilitiesDescription: string
  capabilities: {
    title: string
    body: string
  }[]
  processTitle: string
  process: {
    title: string
    body: string
  }[]
  technologies: string[]
  useCasesTitle: string
  useCases: {
    title: string
    body: string
  }[]
  faqs: {
    question: string
    answer: string
  }[]
  cta: {
    title: string
    description: string
    primaryCta: LinkItem
    secondaryCta: LinkItem
  }
}

export interface ServicesOverviewContent {
  seo: {
    title: string
    description: string
  }
  eyebrow: string
  headline: string
  description: string
  categories: {
    id: string
    title: string
    description: string
    slugs: string[]
  }[]
  cta: {
    title: string
    description: string
    primaryCta: LinkItem
    secondaryCta: LinkItem
  }
}

export interface IndustryDetailContent {
  slug: string
  icon: IconName
  name: string
  eyebrow: string
  headline: string
  description: string
  image: string
  imageAlt: string
  seo: {
    title: string
    description: string
  }
  highlights: {
    label: string
    value: string
  }[]
  challengesTitle: string
  challengesDescription: string
  challenges: {
    title: string
    body: string
  }[]
  solutionsTitle: string
  solutions: {
    title: string
    body: string
  }[]
  deliveredTitle: string
  delivered: {
    name: string
    summary: string
  }[]
  technologies: string[]
  faqs: {
    question: string
    answer: string
  }[]
  cta: {
    title: string
    description: string
    primaryCta: LinkItem
    secondaryCta: LinkItem
  }
}

export interface IndustriesOverviewContent {
  seo: {
    title: string
    description: string
  }
  eyebrow: string
  headline: string
  description: string
  cta: {
    title: string
    description: string
    primaryCta: LinkItem
    secondaryCta: LinkItem
  }
}

export type WorkCategory = 'Web' | 'Apps & iOS' | 'Desktop' | 'Products'

export interface WorkCaseStudyContent {
  slug: string
  client: string
  sector: string
  category?: WorkCategory
  badge: string
  title: string
  headline: string
  summary: string
  overview: string
  image: string
  imageAlt: string
  outcomeTag: string
  liveUrl?: string
  featured?: boolean
  seo: {
    title: string
    description: string
  }
  metadata: {
    label: string
    value: string
  }[]
  challengeTitle: string
  challenge: string
  solutionTitle: string
  solution: string
  keyFeatures: {
    title: string
    body: string
  }[]
  outcomes: {
    label: string
    value: string
  }[]
  technologies: string[]
  cta: {
    title: string
    description: string
    primaryCta: LinkItem
    secondaryCta: LinkItem
  }
}

export interface WorkOverviewContent {
  seo: {
    title: string
    description: string
  }
  eyebrow: string
  headline: string
  description: string
  cta: {
    title: string
    description: string
    primaryCta: LinkItem
    secondaryCta: LinkItem
  }
}
