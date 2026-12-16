import { Check } from 'lucide-react'
import { Container, SectionHeading } from '@/components/site/primitives'
import { homeContent } from '@/lib/content'

export function WhySyftet() {
  const { eyebrow, title, description, items } = homeContent.whySyftet

  return (
    <section id="why-syftet" aria-labelledby="why-title" className="bg-surface py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading id="why-title" eyebrow={eyebrow} title={title} description={description} align="center" />
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ title: itemTitle, body }) => (
            <li key={itemTitle} className="flex gap-4">
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-bold text-foreground">{itemTitle}</h3>
                <p className="leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
