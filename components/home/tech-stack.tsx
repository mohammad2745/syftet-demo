import { Container, SectionHeading } from '@/components/site/primitives'
import { homeContent } from '@/lib/content'

export function TechStack() {
  const { eyebrow, title, description, groups } = homeContent.techStack

  return (
    <section id="tech-stack" aria-labelledby="stack-title" className="py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading id="stack-title" eyebrow={eyebrow} title={title} description={description} />
        <div className="flex flex-col divide-y divide-border border-y border-border">
          {groups.map(({ group, items }) => (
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
