import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { Container, SectionHeading } from '@/components/site/primitives'
import { getIcon, homeContent } from '@/lib/content'

export function Industries() {
  const { eyebrow, title, description, footnote, items } = homeContent.industries

  return (
    <section id="industries" aria-labelledby="industries-title" className="bg-surface py-20 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="industries-title" eyebrow={eyebrow} title={title} description={description} />
          {footnote && <p className="text-sm leading-relaxed text-muted-foreground">{footnote}</p>}
        </div>

        <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {items.map(({ icon, name, note, href }) => {
            const Icon = getIcon(icon)
            return (
              <li
                key={name}
                className="group relative flex flex-col gap-5 bg-card p-7 transition-colors hover:bg-accent/60"
              >
                <div className="flex items-center justify-between">
                  <Icon className="size-7 text-primary" aria-hidden="true" />
                  <ArrowUpRight
                    className="size-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-bold text-card-foreground">
                    <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
                      {name}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{note}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
