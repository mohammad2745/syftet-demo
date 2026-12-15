import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Container, PendingBadge, SectionHeading } from '@/components/site/primitives'

const projects = [
  {
    client: 'Banking client',
    sector: 'Banking & FinTech',
    title: 'Case study title to be confirmed',
    image: '/work/banking.png',
    featured: true,
  },
  {
    client: 'Consumer product',
    sector: 'Consumer apps',
    title: 'Case study title to be confirmed',
    image: '/work/music.png',
  },
  {
    client: 'Enterprise client',
    sector: 'Enterprise platforms',
    title: 'Case study title to be confirmed',
    image: '/work/platform.png',
  },
]

export function Portfolio() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="work-title"
            eyebrow="Featured work"
            title="Real products, told as complete stories."
            description="Each case study will cover the challenge, the solution, product evidence and client-approved outcomes."
          />
          <Link
            href="#work"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            View all work
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <li key={project.image} className={project.featured ? 'lg:row-span-2' : ''}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
                <div
                  className={`relative overflow-hidden bg-surface ${project.featured ? 'aspect-[4/3] lg:aspect-auto lg:flex-1' : 'aspect-[16/9]'}`}
                >
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
                    Concept visual
                  </span>
                </div>
                <div className="flex flex-col gap-4 p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-semibold text-primary">{project.sector}</span>
                    <span aria-hidden="true" className="text-muted-foreground">
                      {'·'}
                    </span>
                    <span className="text-muted-foreground">{project.client}</span>
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground sm:text-2xl">
                    <Link href="#work" className="after:absolute after:inset-0 focus-visible:outline-none">
                      {project.title}
                    </Link>
                  </h3>
                  <div className="flex items-center justify-between gap-4">
                    <PendingBadge>Outcomes pending client approval</PendingBadge>
                    <ArrowRight
                      className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
