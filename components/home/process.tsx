import { Container, SectionHeading } from '@/components/site/primitives'

const steps = [
  { title: 'Discovery', body: 'Goals, users, constraints and success measures agreed up front.' },
  { title: 'Design', body: 'Flows, prototypes and a design system validated with real users.' },
  { title: 'Engineering', body: 'Iterative sprints with working software reviewed every cycle.' },
  { title: 'Validation', body: 'Automated and manual QA, security checks and acceptance testing.' },
  { title: 'Deployment', body: 'Controlled releases, monitoring and a documented handover.' },
  { title: 'Support', body: 'Maintenance, improvements and a team that knows your product.' },
]

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="process-title"
          eyebrow="How we work"
          title="A delivery process you can see into."
          description="Six stages, each with clear outputs, so you always know what is happening and what comes next."
        />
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
