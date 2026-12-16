import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Container, SectionHeading } from '@/components/site/primitives'
import { getIcon, homeContent } from '@/lib/content'

export function Industries() {
  const { eyebrow, title, description, footnote, items } = homeContent.industries

  return (
    <section id="industries" aria-labelledby="industries-title" className="bg-surface py-20 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="industries-title" eyebrow={eyebrow} title={title} description={description} />
          {footnote && <p className="text-sm leading-relaxed text-muted-foreground">{footnote}</p>}
          <Link
            href="/industries"
            scroll={true}
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            Explore all 6 industries
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {items.map(({ icon, name, note, image, href }) => {
            const Icon = getIcon(icon)
            return (
              <li key={name}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-foreground/5">
                  <div className="relative aspect-[16/9] overflow-hidden bg-surface">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <ArrowUpRight
                        className="size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-lg font-bold text-card-foreground">
                        <Link href={href} scroll={true} className="after:absolute after:inset-0 focus-visible:outline-none">
                          {name}
                        </Link>
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{note}</p>
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
