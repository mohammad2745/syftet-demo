import { Check } from 'lucide-react'
import { Container, SectionHeading } from '@/components/site/primitives'

const promises = [
  { title: 'Agile, adaptable delivery', body: 'Scalable processes that flex as your priorities and scope evolve.' },
  { title: 'End-to-end ownership', body: 'Design, development, deployment and support from a single accountable team.' },
  { title: 'Transparent management', body: 'Continuous communication, shared boards and predictable reporting.' },
  { title: 'Quality and security first', body: 'Reviews, testing and secure practices are part of every sprint, not an afterthought.' },
  { title: 'Cross-industry experience', body: 'Delivery across banking, consumer products and enterprise operations.' },
  { title: 'Long-term partnership', body: 'Ongoing maintenance and strategic support long after the first release.' },
]

export function WhySyftet() {
  return (
    <section id="why-syftet" aria-labelledby="why-title" className="bg-surface py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="why-title"
          eyebrow="Why Syftet"
          title="A partner that stays accountable from idea to impact."
          align="center"
        />
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {promises.map(({ title, body }) => (
            <li key={title} className="flex gap-4">
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-bold text-foreground">{title}</h3>
                <p className="leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
