import { Quote } from 'lucide-react'
import { ClientLogoSlider } from '@/components/site/client-logo-slider'
import { Container, PendingBadge, SectionHeading } from '@/components/site/primitives'
import { homeContent, siteContent } from '@/lib/content'

export function Testimonials() {
  const { eyebrow, title, description, clientsLabel, items } = homeContent.testimonials
  const { clients } = siteContent

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="bg-surface py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="testimonials-title"
          eyebrow={eyebrow}
          title={title}
          description={description}
          align="center"
        />

        {clients.length > 0 && <ClientLogoSlider clients={clients} label={clientsLabel} />}

        <ul className="grid gap-5 md:grid-cols-3">
          {items.map((item, index) =>
            item.status === 'published' ? (
              <li key={`${item.author}-${index}`}>
                <figure className="flex h-full flex-col gap-6 rounded-2xl border border-border bg-card p-7">
                  <Quote className="size-8 text-primary/60" aria-hidden="true" />
                  <blockquote className="flex-1 text-base leading-relaxed text-card-foreground">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="flex flex-col gap-0.5 border-t border-border pt-4">
                    <span className="text-sm font-semibold text-card-foreground">{item.author}</span>
                    <span className="text-sm text-muted-foreground">
                      {item.role}, {item.company}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ) : (
              <li key={`${item.slot}-${index}`}>
                <figure className="flex h-full flex-col gap-8 rounded-2xl border border-dashed border-border bg-card p-7">
                  <Quote className="size-8 text-primary/50" aria-hidden="true" />
                  <blockquote className="flex flex-1 flex-col gap-3">
                    <span className="block h-3 w-full rounded-full bg-surface" aria-hidden="true" />
                    <span className="block h-3 w-11/12 rounded-full bg-surface" aria-hidden="true" />
                    <span className="block h-3 w-3/4 rounded-full bg-surface" aria-hidden="true" />
                    <span className="sr-only">Testimonial pending client approval.</span>
                  </blockquote>
                  <figcaption className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="size-10 rounded-full bg-surface" aria-hidden="true" />
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-card-foreground">Name, Role</span>
                        <span className="text-sm text-muted-foreground">{item.slot}</span>
                      </div>
                    </div>
                  </figcaption>
                  <PendingBadge>{item.badgeText ?? 'Pending client approval'}</PendingBadge>
                </figure>
              </li>
            ),
          )}
        </ul>
      </Container>
    </section>
  )
}
