import { techStack } from '@/lib/site-data'
import { Container, SectionHeading } from '@/components/site/primitives'

export function TechStack() {
  return (
    <section aria-labelledby="stack-title" className="py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          id="stack-title"
          eyebrow="Technology"
          title="A proven stack, chosen for the problem."
          description="We work across web, mobile, desktop and enterprise technologies — and only list what our teams actively support."
        />
        <div className="flex flex-col divide-y divide-border border-y border-border">
          {techStack.map(({ group, items }) => (
            <div key={group} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:gap-8">
              <h3 className="w-32 shrink-0 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                {group}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border bg-card px-3.5 py-2 text-sm font-medium text-card-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
