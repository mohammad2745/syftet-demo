import { Quote } from 'lucide-react'
import { Container, PendingBadge, SectionHeading } from '@/components/site/primitives'

const slots = ['Banking & FinTech client', 'Consumer product client', 'Enterprise client']

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="bg-surface py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="testimonials-title"
          eyebrow="Client voices"
          title="In our clients' own words."
          description="Only authentic, client-approved testimonials will appear here."
          align="center"
        />
        <ul className="grid gap-5 md:grid-cols-3">
          {slots.map((slot) => (
            <li key={slot}>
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
                      <span className="text-sm text-muted-foreground">{slot}</span>
                    </div>
                  </div>
                </figcaption>
                <PendingBadge>Pending client approval</PendingBadge>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
