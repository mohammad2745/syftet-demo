import { ArrowRight, CalendarDays, Mail } from 'lucide-react'
import Link from 'next/link'
import { Container } from '@/components/site/primitives'
import { homeContent } from '@/lib/content'

function CtaLink({
  href,
  className,
  children,
}: {
  href: string
  className: string
  children: React.ReactNode
}) {
  if (href.startsWith('mailto:') || href.startsWith('http')) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

export function FinalCta() {
  const { title, description, primaryCta, secondaryCta } = homeContent.finalCta

  return (
    <section id="contact" aria-labelledby="cta-title" className="pb-20 sm:pb-28">
      <Container className="px-3 sm:px-6">
        <div className="flex flex-col items-start gap-10 rounded-3xl bg-foreground px-6 py-14 text-background sm:px-12 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-16">
          <div className="flex max-w-2xl flex-col gap-5">
            <h2 id="cta-title" className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
              {title}
            </h2>
            <p className="text-lg leading-relaxed text-pretty text-background/70">{description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <CtaLink
              href={primaryCta.href}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <CalendarDays className="size-5" aria-hidden="true" />
              {primaryCta.label}
            </CtaLink>
            <CtaLink
              href={secondaryCta.href}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-background/25 px-6 font-semibold text-background transition-colors hover:bg-background/10"
            >
              <Mail className="size-5" aria-hidden="true" />
              {secondaryCta.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </CtaLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
