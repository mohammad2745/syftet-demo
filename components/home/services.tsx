import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { Container, SectionHeading } from '@/components/site/primitives'
import { getIcon, homeContent } from '@/lib/content'

export function Services() {
  const { eyebrow, title, description, cta, items } = homeContent.services

  return (
    <section id="services" aria-labelledby="services-title" className="bg-surface py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading id="services-title" eyebrow={eyebrow} title={title} description={description} />
          <Link
            href={cta.href}
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            {cta.label}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon, title: itemTitle, outcome, body, href }) => {
            const Icon = getIcon(icon)
            return (
              <li key={itemTitle}>
                <article className="group relative flex h-full flex-col gap-6 rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-foreground/5">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium text-primary">{outcome}</p>
                    <h3 className="text-xl font-bold text-card-foreground">
                      <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
                        {itemTitle}
                      </Link>
                    </h3>
                    <p className="leading-relaxed text-muted-foreground">{body}</p>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
