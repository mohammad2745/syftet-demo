import { ArrowUpRight, Code2, Globe, LifeBuoy, Monitor, PenTool, Smartphone } from 'lucide-react'
import Link from 'next/link'
import { Container, SectionHeading } from '@/components/site/primitives'

const services = [
  {
    Icon: Code2,
    title: 'Custom software',
    outcome: 'Replace spreadsheets and workarounds',
    body: 'Purpose-built systems shaped around how your teams actually work — from a focused MVP to a full platform.',
  },
  {
    Icon: Globe,
    title: 'Web platforms',
    outcome: 'Win and serve customers online',
    body: 'Fast, accessible, search-friendly websites and web apps engineered to grow with your traffic and catalogue.',
  },
  {
    Icon: Smartphone,
    title: 'Mobile apps',
    outcome: 'Reach users where they are',
    body: 'Native and cross-platform iOS and Android apps with the reliability your customers expect from daily tools.',
  },
  {
    Icon: Monitor,
    title: 'Desktop applications',
    outcome: 'Keep critical work running offline',
    body: 'Secure desktop software that integrates with existing systems for environments that cannot depend on a browser.',
  },
  {
    Icon: PenTool,
    title: 'Product & UX design',
    outcome: 'Make complex products feel simple',
    body: 'Research-led interface design, design systems and prototypes that reduce friction before code is written.',
  },
  {
    Icon: LifeBuoy,
    title: 'Maintenance & support',
    outcome: 'Stay secure, current and available',
    body: 'Ongoing monitoring, updates and issue resolution so your software keeps performing long after launch.',
  },
]

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-surface py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="Services"
            title="End-to-end engineering, organised around outcomes."
            description="Start with the problem you need solved. We bring the design, engineering and support to solve it."
          />
          <Link
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            Discuss a project
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ Icon, title, outcome, body }) => (
            <li key={title}>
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
                    <Link href="#contact" className="after:absolute after:inset-0 focus-visible:outline-none">
                      {title}
                    </Link>
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
