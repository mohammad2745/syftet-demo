import { ArrowRight, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { Container, SectionHeading } from '@/components/site/primitives'
import { getIcon, homeContent } from '@/lib/content'

export function AiLab() {
  const { eyebrow, title, description, cta, capabilities, demoCard } = homeContent.aiLab

  return (
    <section id="ai-lab" aria-labelledby="ai-lab-title" className="py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionHeading id="ai-lab-title" eyebrow={eyebrow} title={title} description={description} />
          <ul className="grid gap-6 sm:grid-cols-2">
            {capabilities.map(({ icon, title: capTitle, body }) => {
              const Icon = getIcon(icon)
              return (
                <li key={capTitle} className="flex flex-col gap-2">
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                  <h3 className="font-bold text-foreground">{capTitle}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
                </li>
              )
            })}
          </ul>
          <Link
            href={cta.href}
            className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {cta.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <figure className="flex flex-col gap-4 rounded-3xl border border-border bg-surface p-4 sm:p-6">
          <div className="flex items-center justify-between px-2">
            <span className="text-sm font-semibold text-foreground">{demoCard.cardLabel}</span>
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              {demoCard.statusBadge}
            </span>
          </div>
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h3 className="text-lg font-bold text-card-foreground">{demoCard.title}</h3>
            <dl className="flex flex-col gap-4">
              {demoCard.boundaries.map(({ icon, label, value }) => {
                const Icon = getIcon(icon)
                return (
                  <div key={label} className="flex gap-4">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</dt>
                      <dd className="text-sm leading-relaxed text-card-foreground">{value}</dd>
                    </div>
                  </div>
                )
              })}
            </dl>
          </div>
          <figcaption className="flex items-start gap-2 px-2 text-sm leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            {demoCard.caption}
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
