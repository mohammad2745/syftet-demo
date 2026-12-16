import { ArrowRight, ArrowUpRight, CalendarDays } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/site/primitives'
import { allIndustries, getIcon, industriesOverviewContent } from '@/lib/content'

export const metadata: Metadata = {
  title: industriesOverviewContent.seo.title,
  description: industriesOverviewContent.seo.description,
}

export default function IndustriesOverviewPage() {
  const { eyebrow, headline, description, cta } = industriesOverviewContent

  return (
    <main>
      <section aria-labelledby="industries-overview-title" className="border-b border-border py-16 sm:py-24">
        <Container className="flex flex-col gap-6">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-accent-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
            {eyebrow}
          </p>
          <h1
            id="industries-overview-title"
            className="max-w-4xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl"
          >
            {headline}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>
        </Container>
      </section>

      <section aria-label="Industries list" className="bg-surface py-20 sm:py-28">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {allIndustries.map((industry) => {
              const Icon = getIcon(industry.icon)
              return (
                <li key={industry.slug}>
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-foreground/5">
                    <div className="relative aspect-[16/9] overflow-hidden bg-surface">
                      <Image
                        src={industry.image}
                        alt={industry.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-4 p-6">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <ArrowUpRight
                          className="size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="flex flex-1 flex-col gap-2">
                        <h2 className="text-xl font-bold text-card-foreground">
                          <Link
                            href={`/industries/${industry.slug}`}
                            scroll={true}
                            className="after:absolute after:inset-0 focus-visible:outline-none"
                          >
                            {industry.name}
                          </Link>
                        </h2>
                        <p className="text-sm leading-relaxed text-muted-foreground">{industry.description}</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {industry.delivered.slice(0, 3).map((item) => (
                          <span
                            key={item.name}
                            className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-muted-foreground"
                          >
                            {item.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="industries-cta-title" className="py-20 sm:py-28">
        <Container className="px-3 sm:px-6">
          <div className="flex flex-col items-start gap-10 rounded-3xl bg-foreground px-6 py-14 text-background sm:px-12 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-16">
            <div className="flex max-w-2xl flex-col gap-5">
              <h2 id="industries-cta-title" className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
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
