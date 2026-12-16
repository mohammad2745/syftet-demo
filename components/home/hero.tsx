import { ArrowRight, Play } from 'lucide-react'
import Link from 'next/link'
import { Container } from '@/components/site/primitives'
import { homeContent } from '@/lib/content'
import { HeroChatStage } from './orbit-visual'

const reveal =
  'animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both motion-reduce:animate-none'

export function Hero() {
  const { badge, headline, headlineHighlight, description, primaryCta, secondaryCta, facts } = homeContent.hero

  return (
    <>
      <section aria-labelledby="hero-title" className="py-14 sm:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-7">
            <p
              className={`${reveal} inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-accent-foreground`}
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
              {badge}
            </p>
            <h1
              id="hero-title"
              className={`${reveal} delay-100 text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl`}
            >
              {headline}
              <span className="text-primary">{headlineHighlight}</span>
            </h1>
            <p className={`${reveal} delay-200 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground`}>
              {description}
            </p>
            <div className={`${reveal} delay-300 flex flex-wrap items-center gap-3`}>
              <Link
                href={primaryCta.href}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                {primaryCta.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href={secondaryCta.href}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-7 text-sm font-medium text-foreground transition-colors hover:bg-surface"
              >
                <Play className="size-4" aria-hidden="true" />
                {secondaryCta.label}
              </Link>
            </div>
          </div>

          <div className={`${reveal} delay-200`}>
            <HeroChatStage />
          </div>
        </Container>
      </section>

      <section aria-label="Company at a glance" className="border-y border-border bg-surface">
        <Container>
          <dl className="grid gap-8 py-9 sm:grid-cols-3 sm:gap-10">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-2">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{fact.label}</dt>
                <dd className="text-base font-medium leading-relaxed text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  )
}
