import { Container, SectionHeading } from '@/components/site/primitives'
import { homeContent } from '@/lib/content'

export function Process() {
  const { eyebrow, title, description, steps } = homeContent.process

  return (
    <section id="process" aria-labelledby="process-title" className="py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading id="process-title" eyebrow={eyebrow} title={title} description={description} />
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-6 bg-card p-7 sm:p-8">
              <span className="font-heading text-sm font-bold text-primary">
                {'Step '}
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-card-foreground">{step.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
