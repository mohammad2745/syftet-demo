import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronRight } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Container, SectionHeading } from '@/components/site/primitives'
import { getAllWorkSlugs, getRelatedWork, getWorkBySlug } from '@/lib/content'

type WorkDetailPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllWorkSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getWorkBySlug(slug)
  if (!project) return {}
  return {
    title: project.seo.title,
    description: project.seo.description,
  }
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params
  const project = getWorkBySlug(slug)
  if (!project) notFound()

  const relatedProjects = getRelatedWork(project.slug, 3)

  return (
    <main>
      {/* Hero */}
      <section aria-labelledby="work-hero-title" className="py-14 sm:py-20">
        <Container className="flex flex-col gap-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <Link href="/work" className="transition-colors hover:text-primary">
              Work
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span aria-current="page" className="font-medium text-foreground">
              {project.client}
            </span>
          </nav>

          <Link
            href="/#work"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to featured work
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="flex flex-col items-start gap-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-accent-foreground">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                  {project.sector}
                </span>
                <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
                  {project.badge}
                </span>
              </div>

              <h1
                id="work-hero-title"
                className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-foreground sm:text-5xl"
              >
                {project.headline}
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">{project.overview}</p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={project.cta.primaryCta.href}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  {project.cta.primaryCta.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-7 text-sm font-medium text-foreground transition-colors hover:bg-surface"
                  >
                    Visit live platform
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href="/work"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-7 text-sm font-medium text-foreground transition-colors hover:bg-surface"
                  >
                    All case studies
                  </Link>
                )}
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-border bg-surface shadow-xl shadow-foreground/5">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Metadata strip */}
      <section aria-label="Project overview" className="border-y border-border bg-surface">
        <Container>
          <dl className="grid gap-8 py-9 sm:grid-cols-2 lg:grid-cols-4">
            {project.metadata.map((item) => (
              <div key={item.label} className="flex flex-col gap-2">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{item.label}</dt>
                <dd className="text-base font-medium leading-relaxed text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Challenge & Solution */}
      <section aria-labelledby="challenge-solution-title" className="py-20 sm:py-28">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            id="challenge-solution-title"
            eyebrow="Case study"
            title="From operational challenge to engineered solution."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">01 · Context</p>
              <h3 className="text-2xl font-bold text-card-foreground">{project.challengeTitle}</h3>
              <p className="leading-relaxed text-muted-foreground">{project.challenge}</p>
            </article>
            <article className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">02 · Delivery</p>
              <h3 className="text-2xl font-bold text-card-foreground">{project.solutionTitle}</h3>
              <p className="leading-relaxed text-muted-foreground">{project.solution}</p>
            </article>
          </div>
        </Container>
      </section>

      {/* Key Features */}
      <section aria-labelledby="features-title" className="bg-surface py-20 sm:py-28">
        <Container className="flex flex-col gap-14">
          <SectionHeading
            id="features-title"
            eyebrow="What we delivered"
            title="Key platform capabilities"
          />
          <ul className="grid gap-5 sm:grid-cols-2">
            {project.keyFeatures.map((feat) => (
              <li key={feat.title} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-7">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-card-foreground">{feat.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{feat.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Outcomes & Tech stack */}
      <section aria-labelledby="outcomes-title" className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div className="flex flex-col gap-10">
            <SectionHeading id="outcomes-title" eyebrow="Impact" title="Delivered outcomes" />
            <dl className="grid gap-4">
              {project.outcomes.map((item) => (
                <div key={item.label} className="rounded-2xl border border-border bg-card p-6">
                  <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">{item.label}</dt>
                  <dd className="mt-1.5 text-base font-medium leading-relaxed text-card-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <div className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-7">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Technology stack</p>
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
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

      {/* Related work */}
      <section aria-labelledby="related-work-title" className="bg-surface py-20 sm:py-24">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading id="related-work-title" eyebrow="More work" title="Explore other case studies" />
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              View all projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-5 md:grid-cols-3">
            {relatedProjects.map((rel) => (
              <li key={rel.slug}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40">
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                    <Image
                      src={rel.image}
                      alt={rel.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="font-semibold text-primary">{rel.sector}</span>
                      <span aria-hidden="true" className="text-muted-foreground">
                        {'·'}
                      </span>
                      <span className="text-muted-foreground">{rel.client}</span>
                    </div>
                    <h3 className="text-lg font-bold text-card-foreground">
                      <Link
                        href={`/work/${rel.slug}`}
                        scroll={true}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {rel.title}
                      </Link>
                    </h3>
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{rel.summary}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* CTA Banner */}
      <section aria-labelledby="work-detail-cta-title" className="py-20 sm:py-28">
        <Container className="px-3 sm:px-6">
          <div className="flex flex-col items-start gap-10 rounded-3xl bg-foreground px-6 py-14 text-background sm:px-12 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-16">
            <div className="flex max-w-2xl flex-col gap-5">
              <h2 id="work-detail-cta-title" className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
                {project.cta.title}
              </h2>
              <p className="text-lg leading-relaxed text-pretty text-background/70">{project.cta.description}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={project.cta.primaryCta.href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <CalendarDays className="size-5" aria-hidden="true" />
                {project.cta.primaryCta.label}
              </a>
              <Link
                href={project.cta.secondaryCta.href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-background/25 px-6 font-semibold text-background transition-colors hover:bg-background/10"
              >
                {project.cta.secondaryCta.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}
