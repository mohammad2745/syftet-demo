import { ArrowRight, ArrowUpRight, CalendarDays } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Container, SectionHeading } from '@/components/site/primitives'
import { getIcon, getServiceBySlug, servicesOverviewContent } from '@/lib/content'

export const metadata: Metadata = {
  title: servicesOverviewContent.seo.title,
  description: servicesOverviewContent.seo.description,
}

export default function ServicesOverviewPage() {
  const { eyebrow, headline, description, categories, cta } = servicesOverviewContent

  return (
    <main>
        <section aria-labelledby="services-overview-title" className="border-b border-border py-16 sm:py-24">
          <Container className="flex flex-col gap-6">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-accent-foreground">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
              {eyebrow}
            </p>
            <h1
              id="services-overview-title"
              className="max-w-4xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl"
            >
              {headline}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>
            <nav aria-label="Service categories" className="flex flex-wrap gap-2 pt-2">
              {categories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="inline-flex h-10 items-center rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {cat.title}
                </a>
              ))}
            </nav>
          </Container>
        </section>

        {categories.map((category, index) => {
          const services = category.slugs
            .map((slug) => getServiceBySlug(slug))
            .filter((s): s is NonNullable<typeof s> => Boolean(s))

          return (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-title`}
              className={index % 2 === 0 ? 'bg-surface py-20 sm:py-24' : 'py-20 sm:py-24'}
            >
              <Container className="flex flex-col gap-12">
                <SectionHeading
                  id={`${category.id}-title`}
                  eyebrow={`0${index + 1} · Pillar`}
                  title={category.title}
                  description={category.description}
                />

                <ul className="grid gap-5 sm:grid-cols-2">
                  {services.map((service) => {
                    const Icon = getIcon(service.icon)
                    return (
                      <li key={service.slug}>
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
                          <div className="flex flex-1 flex-col gap-2">
                            <p className="text-sm font-medium text-primary">{service.outcome}</p>
                            <h3 className="text-xl font-bold text-card-foreground">
                              <Link
                                href={`/services/${service.slug}`}
                                className="after:absolute after:inset-0 focus-visible:outline-none"
                              >
                                {service.title}
                              </Link>
                            </h3>
                            <p className="leading-relaxed text-muted-foreground">{service.description}</p>
                          </div>
                          <div className="flex flex-wrap gap-1.5 pt-2">
                            {service.technologies.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-muted-foreground"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </article>
                      </li>
                    )
                  })}
                </ul>
              </Container>
            </section>
          )
        })}

        <section aria-labelledby="services-cta-title" className="py-20 sm:py-28">
          <Container className="px-3 sm:px-6">
            <div className="flex flex-col items-start gap-10 rounded-3xl bg-foreground px-6 py-14 text-background sm:px-12 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-16">
              <div className="flex max-w-2xl flex-col gap-5">
                <h2 id="services-cta-title" className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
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
