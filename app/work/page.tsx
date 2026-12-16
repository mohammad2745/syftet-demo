import { ArrowRight, CalendarDays } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/site/primitives'
import { WorkGrid } from '@/components/work/work-grid'
import { allWorkCaseStudies, workOverviewContent } from '@/lib/content'

export const metadata: Metadata = {
  title: workOverviewContent.seo.title,
  description: workOverviewContent.seo.description,
}

export default function WorkOverviewPage() {
  const { eyebrow, headline, description, cta } = workOverviewContent

  return (
    <main>
      <section aria-labelledby="work-overview-title" className="border-b border-border py-16 sm:py-24">
        <Container className="flex flex-col gap-6">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-accent-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
            {eyebrow}
          </p>
          <h1
            id="work-overview-title"
            className="max-w-4xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl"
          >
            {headline}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>
        </Container>
      </section>

      <section aria-label="Case studies" className="bg-surface py-20 sm:py-28">
        <Container>
          <WorkGrid projects={allWorkCaseStudies} />
        </Container>
      </section>

      <section aria-labelledby="work-cta-title" className="py-20 sm:py-28">
        <Container className="px-3 sm:px-6">
          <div className="flex flex-col items-start gap-10 rounded-3xl bg-foreground px-6 py-14 text-background sm:px-12 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-16">
            <div className="flex max-w-2xl flex-col gap-5">
              <h2 id="work-cta-title" className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
                {cta.title}
              </h2>
              <p className="text-lg leading-relaxed text-pretty text-background/70">{cta.description}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={cta.primaryCta.href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <CalendarDays className="size-5" aria-hidden="true" />
                {cta.primaryCta.label}
              </a>
              <Link
                href={cta.secondaryCta.href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-background/25 px-6 font-semibold text-background transition-colors hover:bg-background/10"
              >
                {cta.secondaryCta.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}
