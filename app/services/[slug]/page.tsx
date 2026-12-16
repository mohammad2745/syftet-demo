import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Container, SectionHeading } from '@/components/site/primitives'
import { getAllServiceSlugs, getIcon, getRelatedServices, getServiceBySlug } from '@/lib/content'

type ServicePageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return {}
  return {
    title: service.seo.title,
    description: service.seo.description,
  }
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const Icon = getIcon(service.icon)
  const relatedServices = getRelatedServices(service.slug, 3)

  return (
    <main>
        {/* Hero */}
        <section aria-labelledby="service-hero-title" className="py-14 sm:py-20">
          <Container className="flex flex-col gap-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <ChevronRight className="size-3.5" aria-hidden="true" />
              <Link href="/services" className="transition-colors hover:text-primary">
                Services
              </Link>
              <ChevronRight className="size-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-foreground">
                {service.title}
              </span>
            </nav>

            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All services
            </Link>

            <div className="flex flex-col items-start gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-accent-foreground">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                  {service.eyebrow}
                </p>
              </div>

              <h1
                id="service-hero-title"
                className="max-w-4xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl"
              >
                {service.headline}
              </h1>

              <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
                {service.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={service.cta.primaryCta.href}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  {service.cta.primaryCta.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <Link
                  href="/#work"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-7 text-sm font-medium text-foreground transition-colors hover:bg-surface"
                >
                  View featured work
                </Link>
              </div>
            </div>
          </Container>
        </section>

        {/* Highlights strip */}
        <section aria-label="Service highlights" className="border-y border-border bg-surface">
          <Container>
            <dl className="grid gap-8 py-9 sm:grid-cols-3 sm:gap-10">
              {service.highlights.map((item) => (
                <div key={item.label} className="flex flex-col gap-2">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{item.label}</dt>
                  <dd className="text-base font-medium leading-relaxed text-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* Capabilities */}
        <section aria-labelledby="capabilities-title" className="py-20 sm:py-28">
          <Container className="flex flex-col gap-14">
            <SectionHeading
              id="capabilities-title"
              eyebrow="Capabilities"
              title={service.capabilitiesTitle}
              description={service.capabilitiesDescription}
            />
            <ul className="grid gap-5 sm:grid-cols-2">
              {service.capabilities.map((cap) => (
                <li
                  key={cap.title}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-7"
                >
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold text-card-foreground">{cap.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{cap.body}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Process */}
        <section aria-labelledby="service-process-title" className="bg-surface py-20 sm:py-28">
          <Container className="flex flex-col gap-14">
            <SectionHeading id="service-process-title" eyebrow="Delivery workflow" title={service.processTitle} />
            <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {service.process.map((step, i) => (
                <li key={step.title} className="flex flex-col gap-5 bg-card p-7">
                  <span className="font-heading text-sm font-bold text-primary">
                    {'Step '}
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-bold text-card-foreground">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Use cases & Tech stack */}
        <section aria-labelledby="use-cases-title" className="py-20 sm:py-28">
          <Container className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <div className="flex flex-col gap-10">
              <SectionHeading id="use-cases-title" eyebrow="Use cases" title={service.useCasesTitle} />
              <ul className="flex flex-col gap-4">
                {service.useCases.map((uc) => (
                  <li key={uc.title} className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="text-lg font-bold text-card-foreground">{uc.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{uc.body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
              <div className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-7">
                <p className="text-sm font-semibold uppercase tracking-widest text-primary">Technologies & tools</p>
                <ul className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-border bg-card px-3.5 py-2 text-sm font-medium text-card-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* FAQs */}
        {service.faqs.length > 0 && (
          <section aria-labelledby="service-faq-title" className="bg-surface py-20 sm:py-28">
            <Container className="flex flex-col gap-12">
              <SectionHeading id="service-faq-title" eyebrow="FAQ" title="Common questions" />
              <dl className="grid gap-5 md:grid-cols-2">
                {service.faqs.map((faq) => (
                  <div key={faq.question} className="flex flex-col gap-2.5 rounded-2xl border border-border bg-card p-7">
                    <dt className="text-base font-bold text-card-foreground">{faq.question}</dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </Container>
          </section>
        )}

        {/* Related services */}
        <section aria-labelledby="related-services-title" className="py-20 sm:py-24">
          <Container className="flex flex-col gap-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading id="related-services-title" eyebrow="Explore more" title="Related services" />
              <Link
                href="/services"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
              >
                View all 12 services
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="grid gap-5 md:grid-cols-3">
              {relatedServices.map((rel) => {
                const RelIcon = getIcon(rel.icon)
                return (
                  <li key={rel.slug}>
                    <article className="group relative flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40">
                      <div className="flex items-start justify-between">
                        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                          <RelIcon className="size-5" aria-hidden="true" />
                        </span>
                        <ArrowUpRight
                          className="size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <p className="text-xs font-medium text-primary">{rel.outcome}</p>
                        <h3 className="text-lg font-bold text-card-foreground">
                          <Link
                            href={`/services/${rel.slug}`}
                            className="after:absolute after:inset-0 focus-visible:outline-none"
                          >
                            {rel.shortTitle}
                          </Link>
                        </h3>
                        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{rel.description}</p>
                      </div>
                    </article>
                  </li>
                )
              })}
            </ul>
          </Container>
        </section>

        {/* CTA Banner */}
        <section aria-labelledby="service-cta-title" className="pb-20 sm:pb-28">
          <Container className="px-3 sm:px-6">
            <div className="flex flex-col items-start gap-10 rounded-3xl bg-foreground px-6 py-14 text-background sm:px-12 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-16">
              <div className="flex max-w-2xl flex-col gap-5">
                <h2 id="service-cta-title" className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
                  {service.cta.title}
                </h2>
                <p className="text-lg leading-relaxed text-pretty text-background/70">{service.cta.description}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a
                  href={service.cta.primaryCta.href}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <CalendarDays className="size-5" aria-hidden="true" />
                  {service.cta.primaryCta.label}
                </a>
                <Link
                  href={service.cta.secondaryCta.href}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-background/25 px-6 font-semibold text-background transition-colors hover:bg-background/10"
                >
                  {service.cta.secondaryCta.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </main>
  )
}
