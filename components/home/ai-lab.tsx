import { ArrowRight, Bot, Database, FileSearch, LineChart, ShieldCheck, UserCheck, Workflow } from 'lucide-react'
import Link from 'next/link'
import { Container, SectionHeading } from '@/components/site/primitives'

const capabilities = [
  { Icon: FileSearch, title: 'Document intelligence', body: 'Extract and classify information from forms, contracts and records.' },
  { Icon: Bot, title: 'Conversational assistants', body: 'Grounded assistants for customers and internal teams.' },
  { Icon: Workflow, title: 'Workflow automation', body: 'Route, summarise and triage repetitive operational work.' },
  { Icon: LineChart, title: 'Predictive insight', body: 'Forecasting and anomaly signals built on your own data.' },
]

const boundaries = [
  { Icon: Bot, label: 'What it does', value: 'Summarises incoming support tickets and suggests a category' },
  { Icon: Database, label: 'Data it uses', value: 'Sample, non-personal tickets only' },
  { Icon: UserCheck, label: 'Human review', value: 'Every suggestion is confirmed by an agent' },
]

export function AiLab() {
  return (
    <section id="ai-lab" aria-labelledby="ai-lab-title" className="py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="ai-lab-title"
            eyebrow="AI & innovation"
            title="Practical AI, with the boundaries made visible."
            description="Our AI Lab will show working demonstrations and real project evidence — always clear about what is a prototype and what is in production."
          />
          <ul className="grid gap-6 sm:grid-cols-2">
            {capabilities.map(({ Icon, title, body }) => (
              <li key={title} className="flex flex-col gap-2">
                <Icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="font-bold text-foreground">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
              </li>
            ))}
          </ul>
          <Link
            href="#contact"
            className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Explore an AI use case
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <figure className="flex flex-col gap-4 rounded-3xl border border-border bg-surface p-4 sm:p-6">
          <div className="flex items-center justify-between px-2">
            <span className="text-sm font-semibold text-foreground">AI Lab · Demo card</span>
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">Prototype</span>
          </div>
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h3 className="text-lg font-bold text-card-foreground">Support ticket triage</h3>
            <dl className="flex flex-col gap-4">
              {boundaries.map(({ Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</dt>
                    <dd className="text-sm leading-relaxed text-card-foreground">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
          <figcaption className="flex items-start gap-2 px-2 text-sm leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            Illustrative layout. Every live demo will state its purpose, data source and where human review applies.
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
