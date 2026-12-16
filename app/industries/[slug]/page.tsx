import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronRight } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Container, SectionHeading } from '@/components/site/primitives'
import { getAllIndustrySlugs, getIcon, getIndustryBySlug, getRelatedIndustries } from '@/lib/content'

type IndustryPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllIndustrySlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params
  const industry = getIndustryBySlug(slug)
  if (!industry) return {}
  return {
    title: industry.seo.title,
    description: industry.seo.description,
  }
}

export default async function IndustryDetailPage({ params }: IndustryPageProps) {
  const { slug } = await params
  const industry = getIndustryBySlug(slug)
  if (!industry) notFound()

  const Icon = getIcon(industry.icon)
  const relatedIndustries = getRelatedIndustries(industry.slug, 3)

  return (
    <main>
      {/* Hero with bespoke industry visual */}
      <section aria-labelledby="industry-hero-title" className="py-14 sm:py-20">
        <Container className="flex flex-col gap-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <Link href="/industries" className="transition-colors hover:text-primary">
              Industries
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span aria-current="page" className="font-medium text-foreground">
              {industry.name}
            </span>
          </nav>

          <Link
            href="/#industries"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to industries
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div className="flex flex-col items-start gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-accent-foreground">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                  {industry.eyebrow}
                </p>
              </div>

              <h1
                id="industry-hero-title"
                className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-foreground sm:text-5xl"
              >
                {industry.headline}
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
                {industry.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={industry.cta.primaryCta.href}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  {industry.cta.primaryCta.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <Link
                  href="/services"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-7 text-sm font-medium text-foreground transition-colors hover:bg-surface"
                >
                  Explore our services
                </Link>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-border bg-surface shadow-xl shadow-foreground/5">
              <Image
                src={industry.image}
                alt={industry.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Highlights strip */}
      <section aria-label="Industry highlights" className="border-y border-border bg-surface">
        <Container>
          <dl className="grid gap-8 py-9 sm:grid-cols-3 sm:gap-10">
            {industry.highlights.map((item) => (
              <div key={item.label} className="flex flex-col gap-2">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{item.label}</dt>
                <dd className="text-base font-medium leading-relaxed text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Sector challenges */}
      <section aria-labelledby="challenges-title" className="py-20 sm:py-28">
        <Container className="flex flex-col gap-14">
          <SectionHeading
            id="challenges-title"
            eyebrow="Domain realities"
            title={industry.challengesTitle}
            description={industry.challengesDescription}
          />
          <ul className="grid gap-5 sm:grid-cols-2">
            {industry.challenges.map((item, i) => (
              <li key={item.title} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-7">
                <span className="font-heading text-sm font-bold text-primary">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xl font-bold text-card-foreground">{item.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Solutions */}
      <section aria-labelledby="solutions-title" className="bg-surface py-20 sm:py-28">
        <Container className="flex flex-col gap-14">
          <SectionHeading id="solutions-title" eyebrow="Capabilities" title={industry.solutionsTitle} />
          <ul className="grid gap-5 sm:grid-cols-2">
            {industry.solutions.map((sol) => (
              <li key={sol.title} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-7">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-card-foreground">{sol.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{sol.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Delivered projects & Tech stack */}
      <section aria-labelledby="delivered-title" className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div className="flex flex-col gap-10">
            <SectionHeading id="delivered-title" eyebrow="Track record" title={industry.deliveredTitle} />
            <ul className="flex flex-col gap-4">
              {industry.delivered.map((proj) => (
                <li key={proj.name} className="rounded-2xl border border-border bg-card p-6">
                  <h3 className="text-lg font-bold text-card-foreground">{proj.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{proj.summary}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <div className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-7">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Core technologies</p>
              <ul className="flex flex-wrap gap-2">
                {industry.technologies.map((tech) => (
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
      {industry.faqs.length > 0 && (
        <section aria-labelledby="industry-faq-title" className="bg-surface py-20 sm:py-28">
          <Container className="flex flex-col gap-12">
            <SectionHeading id="industry-faq-title" eyebrow="FAQ" title="Common questions" />
            <dl className="grid gap-5 md:grid-cols-2">
              {industry.faqs.map((faq) => (
                <div key={faq.question} className="flex flex-col gap-2.5 rounded-2xl border border-border bg-card p-7">
                  <dt className="text-base font-bold text-card-foreground">{faq.question}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      {/* Related industries */}
      <section aria-labelledby="related-industries-title" className="py-20 sm:py-24">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading id="related-industries-title" eyebrow="Explore more" title="Other industries we serve" />
            <Link
              href="/industries"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              View all 6 industries
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-5 md:grid-cols-3">
            {relatedIndustries.map((rel) => {
              const RelIcon = getIcon(rel.icon)
              return (
                <li key={rel.slug}>
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40">
                    <div className="relative aspect-[16/9] overflow-hidden bg-surface">
                      <Image
                        src={rel.image}
                        alt={rel.imageAlt}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-4 p-6">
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
                        <h3 className="text-lg font-bold text-card-foreground">
                          <Link
                            href={`/industries/${rel.slug}`}
                            scroll={true}
                            className="after:absolute after:inset-0 focus-visible:outline-none"
                          >
                            {rel.name}
                          </Link>
                        </h3>
                        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{rel.description}</p>
                      </div>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>

      {/* CTA Banner */}
      <section aria-labelledby="industry-cta-title" className="pb-20 sm:pb-28">
        <Container className="px-3 sm:px-6">
          <div className="flex flex-col items-start gap-10 rounded-3xl bg-foreground px-6 py-14 text-background sm:px-12 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-16">
            <div className="flex max-w-2xl flex-col gap-5">
              <h2 id="industry-cta-title" className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
                {industry.cta.title}
              </h2>
              <p className="text-lg leading-relaxed text-pretty text-background/70">{industry.cta.description}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={industry.cta.primaryCta.href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <CalendarDays className="size-5" aria-hidden="true" />
                {industry.cta.primaryCta.label}
              </a>
              <Link
                href={industry.cta.secondaryCta.href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-background/25 px-6 font-semibold text-background transition-colors hover:bg-background/10"
              >
                {industry.cta.secondaryCta.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}
